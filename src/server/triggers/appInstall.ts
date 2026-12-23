import { redis } from "@devvit/web/server";
import type { Context } from "hono";
import { INSTALL_DATE_KEY } from "../core";
import { scheduleAdhocCleanup } from "../tasks";

export const onAppInstall = async (c: Context) => {
    await redis.set(INSTALL_DATE_KEY, new Date().getTime().toString());

    await redis.del("cleanupRecentlyRun");

    await scheduleAdhocCleanup();

    return c.json({ message: "app installed" }, 200);
};
