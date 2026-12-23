import type { Context } from "hono";
import { scheduleAdhocCleanup } from "../tasks";

export const onAppUpgrade = async (c: Context) => {
    await scheduleAdhocCleanup();

    return c.json({ message: "app upgraded" }, 200);
};
