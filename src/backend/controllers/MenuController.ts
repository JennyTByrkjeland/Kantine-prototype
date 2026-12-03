import "server-only";
import { connection } from "next/server";
import { getToday, getWeekday } from "@/src/backend/lib/dates";
import type { MenuService } from "@/src/backend/services/MenuService";

export class MenuController {
  constructor(private readonly service: MenuService) {}

  // Public: today's menu and the weekly menu, for the guest view
  async current(): Promise<Response> {
    await connection();            // request time: must come before getToday()
    const today = getToday();
    const weekday = getWeekday(today);

    const [todaysDishes, todaysSnacks, weeklyDishes] = await Promise.all([
      this.service.dishesForWeekday(weekday),
      this.service.snacksForWeekday(weekday),
      this.service.weeklyDishes(),
    ]);

    return Response.json(
      { today, weekday, todaysDishes, todaysSnacks, weeklyDishes },
      { headers: { "Cache-Control": "no-store" } }   // never serve yesterday's menu from a cache
    );
  }
}