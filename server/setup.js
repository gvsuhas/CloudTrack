import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
try {
  writeFileSync(
    new URL(".env", import.meta.url),
    "MONGODB_URI=mongodb://127.0.0.1:27017/cloudtrack\nJWT_SECRET=" +
      randomBytes(48).toString("hex") +
      "\nPORT=5000\n",
    { flag: "wx", mode: 0o600 },
  );
  console.log(
    "Created server/.env for local MongoDB. For Atlas, replace MONGODB_URI.",
  );
} catch (err) {
  if (err.code !== "EEXIST") throw err;
  console.log(
    "Existing server/.env preserved. Check the settings against .env.example.",
  );
}
