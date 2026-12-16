// app/api/auth/logout/route.ts
import { authController } from "@/src/backend/container";
export const POST = () => authController.logout();