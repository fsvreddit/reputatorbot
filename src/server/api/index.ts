import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { getLeaderboard } from "./getLeaderboard";
import { checkMyScore } from "./checkMyScore";

export const apiRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Api,
        method: "GET",
        path: "/api/leaderboard",
        handler: getLeaderboard,
    },
    {
        type: DevvitRouteType.Api,
        method: "GET",
        path: "/api/check-my-score",
        handler: checkMyScore,
    },
];
