// app/api/auth/login/route.ts
import { authController } from "@/src/backend/container";
export const POST = (request: Request) => authController.login(request);