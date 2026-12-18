import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { handleMustSelectCommandValidator } from "./mustSelectCommand.js";
import { handleFlairTextTemplateIncludesPlaceholderValidator } from "./flairTextTemplateIncludesPlaceholder.js";
import { handleFlairTemplateValidator } from "./flairTemplateValid.js";
import { handleLeaderboardSizeValidator } from "./leaderboardSizeValid.js";
import { handleWikiPageNameValidator } from "./wikiPageValid.js";
import { handleSelectFieldHasOptionChosen } from "./selectFieldHasOptionChosen.js";

export const validatorRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/must-select-command",
        handler: handleMustSelectCommandValidator,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/flair-text-template-includes-placeholder",
        handler: handleFlairTextTemplateIncludesPlaceholderValidator,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/flair-template-valid",
        handler: handleFlairTemplateValidator,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/leaderboard-size-valid",
        handler: handleLeaderboardSizeValidator,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/wiki-page-name-valid",
        handler: handleWikiPageNameValidator,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/select-field-has-option-chosen",
        handler: handleSelectFieldHasOptionChosen,
    },
];
