import "dotenv/config";
import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import { auth, authenticated } from "./auth.js";
import { User, Resource } from "./models.js";
import { check, resource } from "./validation.js";

const app = express();
app.use(helmet(), express.json({ limit: "16kb" }));
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  if (req.method !== "GET")
    check(req.get("X-CloudTrack") === "1", "Missing application header", 403);
  next();
});
app.get("/api/health", (req, res) => {
  const ok = mongoose.connection.readyState === 1;
  res.status(ok ? 200 : 503).json({ ok });
});
app.use("/api/auth", auth);
const routes = express.Router();
app.use("/api/resources", authenticated, routes);
routes.get("/", async (req, res) => {
  res.json(await Resource.find({ owner: req.user.id }).sort({ createdAt: -1 }));
});
routes.post("/", async (req, res) => {
  res
    .status(201)
    .json(await Resource.create({ ...resource(req.body), owner: req.user.id }));
});
routes.use("/:id", (req, res, next) => {
  check(mongoose.isObjectIdOrHexString(req.params.id), "Invalid resource ID");
  req.filter = { _id: req.params.id, owner: req.user.id };
  next();
});
routes
  .route("/:id")
  .get(async (req, res) =>
    sendResource(res, await Resource.findOne(req.filter)),
  )
  .put(async (req, res) =>
    sendResource(
      res,
      await Resource.findOneAndUpdate(req.filter, resource(req.body), {
        new: true,
      }),
    ),
  )
  .delete(async (req, res) =>
    sendResource(res, await Resource.findOneAndDelete(req.filter)),
  );
function sendResource(res, item) {
  check(item, "Resource not found", 404);
  res.json(item);
}
app.use((req, res) => res.status(404).json({ message: "Unknown route" }));
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.code === 11000)
    return res.status(409).json({ message: "Email already registered" });
  if (err.publicStatus)
    return res.status(err.publicStatus).json({ message: err.message });
  if ([400, 413].includes(err.status))
    return res.status(err.status).json({ message: "Invalid request body" });
  res
    .status(500)
    .json({ message: "Server error. Check database connectivity." });
});
if (!process.env.MONGODB_URI || (process.env.JWT_SECRET || "").length < 32)
  throw new Error(
    "Configure server/.env with MONGODB_URI and a random JWT_SECRET of at least 32 characters",
  );
try {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });
  await User.init();
  app.listen(process.env.PORT || 5000, () =>
    console.log("CloudTrack API ready"),
  );
} catch {
  console.error(
    "Database startup failed. Check MongoDB URI, credentials and network access.",
  );
  process.exit(1);
}
