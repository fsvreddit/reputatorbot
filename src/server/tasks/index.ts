import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { SchedulerJob } from "../core/constants.js";
import { handleCleanupJob } from "./cleanup.js";
import { updateLeaderboardJob } from "./updateLeaderboard.js";

export { scheduleAdhocCleanup, setCleanupForUsers } from "./cleanup";

export const taskRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.CleanupJob,
        path: "/internal/tasks/cleanup-job",
        handler: handleCleanupJob,
    },
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.UpdateLeaderboard,
        path: "/internal/tasks/update-leaderboard-job",
        handler: updateLeaderboardJob,
    },
];
