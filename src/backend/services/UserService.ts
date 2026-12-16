import "server-only";
import type postgres from "postgres";
import { User, type UserCredentials, type UserRow } from "@/src/backend/models/User";

export class UserService {
  constructor(private readonly db: postgres.Sql) {}

  async findCredentialsByEmail(email: string): Promise<UserCredentials | null> {
    const rows = await this.db<UserCredentials[]>`
      SELECT u.id, u.email, u.password_hash AS "passwordHash",
             u.is_active AS "isActive", r.name AS role
      FROM users u
      JOIN roles r ON r.id = u.role_id
      WHERE lower(u.email) = lower(${email})
    `;
    return rows[0] ?? null;
  }

  async findById(id: number): Promise<User | null> {
    const rows = await this.db<UserRow[]>`
      SELECT u.id, u.email, u.is_active AS "isActive", r.name AS role
      FROM users u
      JOIN roles r ON r.id = u.role_id
      WHERE u.id = ${id}
    `;
    return rows[0] ? User.fromRow(rows[0]) : null;
  }
}