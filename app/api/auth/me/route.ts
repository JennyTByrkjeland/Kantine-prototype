// app/api/auth/me/route.ts
import { authController } from "@/src/backend/container";
export const GET = () => authController.me();