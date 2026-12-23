import type { Context } from "hono";
import { cache, redis } from "@devvit/web/server";
import { POINTS_STORE_KEY } from "../core";
import type { CheckMyScoreResponse } from "../../shared";

async function checkMyScoreHandler (username: string): Promise<CheckMyScoreResponse> {
    const [leaderboardSize, rank, score] = await Promise.all([
        redis.zCard(POINTS_STORE_KEY),
        redis.zRank(POINTS_STORE_KEY, username),
        redis.zScore(POINTS_STORE_KEY, username),
    ]);

    if (rank === undefined || score === undefined || leaderboardSize === 0) {
        return { found: false };
    }

    console.log(`Leaderboard size: ${leaderboardSize}, Rank: ${rank}, Score: ${score}`);

    return {
        found: true,
        rank: leaderboardSize - rank,
        score,
    };
}

export const checkMyScore = async (c: Context) => {
    const username = c.req.query("username");
    if (!username) {
        return c.json({ error: "Username is required" }, 500);
    }

    const response = await cache(() => checkMyScoreHandler(username), { key: `userScore:${username}`, ttl: 60 });

    return c.json<CheckMyScoreResponse>(response);
};
