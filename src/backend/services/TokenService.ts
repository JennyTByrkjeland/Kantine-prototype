import "server-only";
import jwt from "jsonwebtoken";
import { config } from "@/src/backend/config/env";

export const SESSION_COOKIE = "session";

export class TokenService {
  readonly ttlSeconds = config.JWT_TTL_SECONDS;

  async sign(userId: number): Promise<string> {
    return jwt.sign({}, config.JWT_SECRET, {
      algorithm: "HS256",
      subject: String(userId),
      issuer: config.JWT_ISSUER,
      expiresIn: this.ttlSeconds,
    });
  }

  // Returns the user id, or null if the token is invalid, tampered with, or expired
  async verify(token: string): Promise<number | null> {
    try {
      const payload = jwt.verify(token, config.JWT_SECRET, {
        algorithms: ["HS256"],      // always pin the algorithm
        issuer: config.JWT_ISSUER,
      });
      if (typeof payload === "string") return null;
      const id = Number(payload.sub);
      return Number.isInteger(id) && id > 0 ? id : null;
    } catch {
      return null;
    }
  }
}