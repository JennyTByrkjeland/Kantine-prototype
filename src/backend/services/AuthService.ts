import "server-only";
import bcrypt from "bcryptjs";
import { User } from "@/src/backend/models/User";
import type { UserService } from "@/src/backend/services/UserService";

// Compared against when the email doesn't exist, so a login attempt takes about as long
// whether or not the account exists
let dummyHash: Promise<string> | null = null;
const getDummyHash = () => (dummyHash ??= bcrypt.hash("not-a-real-password", 12));

export class AuthService {
  constructor(private readonly users: UserService) {}

  // Returns the user if the credentials are valid, otherwise null
  async login(email: string, password: string): Promise<User | null> {
    const credentials = await this.users.findCredentialsByEmail(email);
    const hash = credentials?.passwordHash ?? (await getDummyHash());
    const passwordMatches = await bcrypt.compare(password, hash);

    if (!credentials || !passwordMatches || !credentials.isActive) return null;
    return User.fromRow(credentials);
  }
}