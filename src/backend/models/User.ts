export type UserRow = { id: number; email: string; role: string; isActive: boolean };
export type UserCredentials = UserRow & { passwordHash: string };

export class User {
  constructor(
    readonly id: number,
    readonly email: string,
    readonly role: string,
    readonly isActive: boolean
  ) {}

  static fromRow(row: UserRow) {
    return new User(row.id, row.email, row.role, row.isActive);
  }

  // The password hash is never part of the public user
  toJSON() {
    return { id: this.id, email: this.email, role: this.role };
  }
}