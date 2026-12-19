import type { Context } from "hono";
import { handleAppInstallOrUpgrade } from "../core";

export const onAppUpgrade = async (c: Context) => {
    await handleAppInstallOrUpgrade();

    return c.json({ message: "app upgraded" }, 200);
};
