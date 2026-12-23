import { DevvitRouteDefinition } from "devvit-routes-helper";
import { apiRoutes } from "../api";
import { triggerRoutes } from "../triggers";
import { validatorRoutes } from "../settingsValidators";
import { taskRoutes } from "../tasks";
import { menuRoutes } from "../menus";
import { formRoutes } from "../forms";

export const routes: DevvitRouteDefinition = [
    ...apiRoutes,
    ...triggerRoutes,
    ...validatorRoutes,
    ...taskRoutes,
    ...menuRoutes,
    ...formRoutes,
];
