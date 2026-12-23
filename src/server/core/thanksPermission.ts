export type ThanksPermission = {
    containsUserCommand: boolean;
    containsModCommand: boolean;
    isModerator: boolean;
    isSuperuser: boolean;
    isPostAuthor: boolean;
    anyoneCanAwardPoints: boolean;
};

export function canAwardThanksPoints ({
    containsUserCommand,
    containsModCommand,
    isModerator,
    isSuperuser,
    isPostAuthor,
    anyoneCanAwardPoints,
}: ThanksPermission): boolean {
    if (!containsUserCommand && !containsModCommand) {
        return false;
    }

    return isModerator || isSuperuser || isPostAuthor || anyoneCanAwardPoints;
}
