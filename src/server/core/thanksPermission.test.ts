import { describe, expect, test } from "vitest";
import { canAwardThanksPoints } from "./thanksPermission";

describe("canAwardThanksPoints", () => {
    test.each([
        { containsUserCommand: false, containsModCommand: false },
        { containsUserCommand: true, containsModCommand: false },
        { containsUserCommand: false, containsModCommand: true },
        { containsUserCommand: true, containsModCommand: true },
    ])("allows moderators to use any recognized command configuration: %o", (commands) => {
        expect(canAwardThanksPoints({
            ...commands,
            isModerator: true,
            isSuperuser: false,
            isPostAuthor: false,
            anyoneCanAwardPoints: false,
        })).toBe(commands.containsUserCommand || commands.containsModCommand);
    });

    test.each([
        { containsUserCommand: false, containsModCommand: false },
        { containsUserCommand: true, containsModCommand: false },
        { containsUserCommand: false, containsModCommand: true },
        { containsUserCommand: true, containsModCommand: true },
    ])("allows superusers to use any recognized command configuration: %o", (commands) => {
        expect(canAwardThanksPoints({
            ...commands,
            isModerator: false,
            isSuperuser: true,
            isPostAuthor: false,
            anyoneCanAwardPoints: false,
        })).toBe(commands.containsUserCommand || commands.containsModCommand);
    });

    test.each([
        { containsUserCommand: false, containsModCommand: false },
        { containsUserCommand: true, containsModCommand: false },
        { containsUserCommand: false, containsModCommand: true },
        { containsUserCommand: true, containsModCommand: true },
    ])("allows post authors to use any recognized command configuration: %o", (commands) => {
        expect(canAwardThanksPoints({
            ...commands,
            isModerator: false,
            isSuperuser: false,
            isPostAuthor: true,
            anyoneCanAwardPoints: false,
        })).toBe(commands.containsUserCommand || commands.containsModCommand);
    });

    test.each([
        { containsUserCommand: true, containsModCommand: false },
        { containsUserCommand: false, containsModCommand: true },
        { containsUserCommand: true, containsModCommand: true },
    ])("rejects non-author ordinary users for recognized commands: %o", (commands) => {
        expect(canAwardThanksPoints({
            ...commands,
            isModerator: false,
            isSuperuser: false,
            isPostAuthor: false,
            anyoneCanAwardPoints: false,
        })).toBe(false);
    });

    test.each([
        { containsUserCommand: true, containsModCommand: false },
        { containsUserCommand: false, containsModCommand: true },
        { containsUserCommand: true, containsModCommand: true },
    ])("allows ordinary non-authors when anyone can award points: %o", (commands) => {
        expect(canAwardThanksPoints({
            ...commands,
            isModerator: false,
            isSuperuser: false,
            isPostAuthor: false,
            anyoneCanAwardPoints: true,
        })).toBe(true);
    });
});
