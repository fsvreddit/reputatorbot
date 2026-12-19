export type LeaderboardEntry = {
    rank: number;
    username: string;
    score: number;
};

export type LeaderboardResponse = {
    entries: LeaderboardEntry[];
    size: number;
};

type CheckMyScoreFoundResponse = {
    found: true;
    rank: number;
    score: number;
};

type CheckMyScoreNotFoundResponse = {
    found: false;
};

export type CheckMyScoreResponse = CheckMyScoreFoundResponse | CheckMyScoreNotFoundResponse;
