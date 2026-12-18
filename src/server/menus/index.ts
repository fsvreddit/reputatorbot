import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { handleSetScoreManuallyMenu } from "./setScoreManually.js";
import { handleBackupScoresMenu } from "./backupScores.js";
import { handleRestoreScoresMenu } from "./restoreScores.js";
import { handleSubmitLeaderboardPostMenu } from "./submitLeaderboardPost.js";

export const menuRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Menu,
        path: "/internal/menu/set-score-manually",
        handler: handleSetScoreManuallyMenu,
    },
    {
        type: DevvitRouteType.Menu,
        path: "/internal/menu/backup-scores",
        handler: handleBackupScoresMenu,
    },
    {
        type: DevvitRouteType.Menu,
        path: "/internal/menu/restore-scores",
        handler: handleRestoreScoresMenu,
    },
    {
        type: DevvitRouteType.Menu,
        path: "/internal/menu/submit-leaderboard-post",
        handler: handleSubmitLeaderboardPostMenu,
    },
];
