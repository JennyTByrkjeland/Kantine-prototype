import "server-only";
import { cookies } from "next/headers";
import { LoginInput } from "@/src/backend/lib/schemas";
import { config } from "@/src/backend/config/env";
import type { AdminGuard } from "@/src/backend/middleware/AdminGuard";
import type { AuthService } from "@/src/backend/services/AuthService";
import { SESSION_COOKIE, type TokenService } from "@/src/backend/services/TokenService";
import { BaseController } from "@/src/backend/controllers/BaseController";

export class AuthController extends BaseController {
  constructor(
    private readonly auth: AuthService,
    private readonly tokens: TokenService,
    guard: AdminGuard
  ) {
    super(guard);
  }

  async login(request: Request): Promise<Response> {
    const body = LoginInput.safeParse(await this.readJson(request));
    if (!body.success) return this.error(body.error.issues[0].message, 400);

    const user = await this.auth.login(body.data.email, body.data.password);
    // Same message for a wrong email, a wrong password, and a deactivated account
    if (!user) return this.error("Invalid email or password.", 401);

    const token = await this.tokens.sign(user.id);
    (await cookies()).set(SESSION_COOKIE, token, {
      httpOnly: true,                                   // not readable from browser JavaScript
      secure: config.NODE_ENV === "production",         // HTTPS only in production
      sameSite: "lax",
      path: "/",
      maxAge: this.tokens.ttlSeconds,
    });
    return this.json({ user });
  }

  async logout(): Promise<Response> {
    (await cookies()).delete(SESSION_COOKIE);
    return this.noContent();
  }

  async me(): Promise<Response> {
    const user = await this.guard.getSessionUser();
    return user ? this.json({ user }) : this.error("Unauthorized", 401);
  }
}