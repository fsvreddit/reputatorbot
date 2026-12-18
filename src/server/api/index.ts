import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { getLeaderboard } from "./getLeaderboard";

export const apiRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Api,
        method: "GET",
        path: "/api/leaderboard",
        handler: getLeaderboard,
    },
];
