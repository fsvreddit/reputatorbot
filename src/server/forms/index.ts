import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { FormName } from "../core";
import { handleSubmitLeaderboardPostForm } from "./submitLeaderboardPost.js";
import { handleSetScoreManuallyForm } from "./setScoreManually.js";
import { handleRestoreScoresForm } from "./restoreScores.js";

export const formRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Form,
        formName: FormName.SubmitLeaderboardPost,
        path: "/internal/form/submit-leaderboard-post",
        handler: handleSubmitLeaderboardPostForm,
    },
    {
        type: DevvitRouteType.Form,
        formName: FormName.ManualSetPoints,
        path: "/internal/form/set-score-manually",
        handler: handleSetScoreManuallyForm,
    },
    {
        type: DevvitRouteType.Form,
        formName: FormName.RestoreScores,
        path: "/internal/form/restore-scores",
        handler: handleRestoreScoresForm,
    },
];
