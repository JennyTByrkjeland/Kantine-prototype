import "server-only";
import { cookies } from "next/headers";
import type { User } from "@/src/backend/models/User";
import type { UserService } from "@/src/backend/services/UserService";
import { SESSION_COOKIE, type TokenService } from "@/src/backend/services/TokenService";

export class AdminGuard {
  constructor(
    private readonly tokens: TokenService,
    private readonly users: UserService
  ) {}

  // The logged-in, active user for this request, or null
  async getSessionUser(): Promise<User | null> {
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!token) return null;

    const userId = await this.tokens.verify(token);
    if (userId === null) return null;

    // Loaded from the database each time, so deactivating a user works immediately
    const user = await this.users.findById(userId);
    return user && user.isActive ? user : null;
  }

  // Returns a response if the request must be refused, otherwise null
  async authorize(): Promise<Response | null> {
    const user = await this.getSessionUser();
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    if (user.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });
    return null;
  }
}