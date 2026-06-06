import RouteProvider from "@/app/api/_provider";
import Modules from "@/modules";

export const GET = RouteProvider(Modules.user.controller.userinfo, {
  auth: true,
});
