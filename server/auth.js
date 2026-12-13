import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "./models.js";
import { check, text, password } from "./validation.js";

export const auth = Router();
const limit = rateLimit({
  windowMs: 900000,
  limit: 40,
  message: { message: "Too many attempts. Try again later." },
});
const options = {
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  path: "/api",
};
const profile = (user) => ({ name: user.name, email: user.email, id: user.id });
function issue(res, user) {
  const token = jwt.sign(
    { sub: user.id, v: user.version },
    process.env.JWT_SECRET,
    { expiresIn: "2h" },
  );
  res
    .cookie("cloudtrack", token, { ...options, maxAge: 7200000 })
    .json(profile(user));
}
export async function authenticated(req, res, next) {
  const token = req.headers.cookie
    ?.split(/; */)
    .find((s) => s.startsWith("cloudtrack="))
    ?.slice(11);
  let claims;
  try {
    claims = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return res.status(401).json({ message: "Please sign in again." });
  }
  req.user = await User.findOne({ _id: claims.sub, version: claims.v });
  check(req.user, "Session expired", 401);
  next();
}
auth.post(["/register", "/login"], limit, async (req, res) => {
  const body = req.body || {};
  const email = text(body.email, "email").toLowerCase();
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Invalid email");
  const pass = password(body.password);
  if (req.path === "/register") {
    const name = text(body.name, "name");
    const user = await User.create({
      email,
      name,
      hash: await bcrypt.hash(pass, 12),
    });
    return issue(res.status(201), user);
  }
  const user = await User.findOne({ email });
  check(
    user && (await bcrypt.compare(pass, user.hash)),
    "Incorrect email or password",
    401,
  );
  issue(res, user);
});
auth.get("/me", authenticated, (req, res) => res.json(profile(req.user)));
auth.patch("/me", authenticated, limit, async (req, res) => {
  const user = req.user;
  user.name = text(req.body?.name, "name");
  if (req.body.newPassword) {
    check(
      await bcrypt.compare(password(req.body.currentPassword), user.hash),
      "Incorrect current password",
      403,
    );
    user.hash = await bcrypt.hash(password(req.body.newPassword), 12);
    user.version++;
  }
  await user.save();
  issue(res, user);
});
auth.post("/logout", authenticated, async (req, res) => {
  await User.updateOne({ _id: req.user.id }, { $inc: { version: 1 } });
  res.clearCookie("cloudtrack", options).sendStatus(204);
});
