import { redis } from "@devvit/web/server";
import type { Context } from "hono";
import { handleAppInstallOrUpgrade, INSTALL_DATE_KEY } from "../core";

export const onAppInstall = async (c: Context) => {
    await redis.set(INSTALL_DATE_KEY, new Date().getTime().toString());

    await redis.del("cleanupRecentlyRun");

    await handleAppInstallOrUpgrade();

    return c.json({ message: "app installed" }, 200);
};
