import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function createRefreshToken() {
  return crypto.randomBytes(48).toString("base64url");
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function createAccessToken(userId, sessionId) {
  return jwt.sign(
    {
      sid: String(sessionId)
    },
    env.ACCESS_TOKEN_SECRET,
    {
      subject: String(userId),
      expiresIn: env.ACCESS_TOKEN_EXPIRES_IN,
      issuer: "auth-backend",
      audience: "auth-client"
    }
  );
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.ACCESS_TOKEN_SECRET, {
    issuer: "auth-backend",
    audience: "auth-client"
  });
}

export function createOneTimeToken() {
  return crypto.randomBytes(32).toString("hex");
}