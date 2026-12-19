import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { onAppInstall } from "./appInstall.js";
import { onCommentSubmit } from "./commentSubmit.js";
import { onCommentUpdate } from "./commentUpdate.js";
import { onAppUpgrade } from "./appUpgrade.js";

export const triggerRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppInstall",
        path: "/internal/triggers/app-install",
        handler: onAppInstall,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppUpgrade",
        path: "/internal/triggers/app-upgrade",
        handler: onAppUpgrade,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onCommentSubmit",
        path: "/internal/triggers/comment-submit",
        handler: onCommentSubmit,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onCommentUpdate",
        path: "/internal/triggers/comment-update",
        handler: onCommentUpdate,
    },
];
