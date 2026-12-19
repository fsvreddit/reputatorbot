import { scheduler } from "@devvit/web/server";
import { SchedulerJob } from "./constants";
import { CleanupJobData } from "./types";
import { scheduleAdhocCleanup } from "../tasks";

export async function handleAppInstallOrUpgrade () {
    const expectedJobs = Object.values(SchedulerJob) as string[];

    const jobsToCancel = await scheduler.listJobs()
        .then(jobs => jobs.filter(job => "cron" in job || !expectedJobs.includes(job.name)));

    await Promise.all(jobsToCancel.map(job => scheduler.cancelJob(job.name)));

    const randomMinute = Math.floor(Math.random() * 60);
    const randomHour = Math.floor(Math.random() * 24);

    await scheduler.runJob<CleanupJobData>({
        name: SchedulerJob.CleanupJob,
        cron: `${randomMinute} ${randomHour} * * *`,
        data: {
            fromCron: true,
        },
    });

    await scheduleAdhocCleanup();

    console.log(`Scheduled cleanup job at ${randomHour}:${randomMinute}`);
}
