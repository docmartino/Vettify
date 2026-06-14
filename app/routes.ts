import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  layout("routes/layouts/protected.tsx", [
    index("routes/index.tsx"),
    route("dashboard", "routes/dashboard/index.tsx"),
    route("tests", "routes/tests/index.tsx"),
    route("tests/new", "routes/tests/new.tsx"),
    route("questions", "routes/questions/index.tsx"),
    route("questions/categories", "routes/questions/categories.tsx"),
    route("candidates", "routes/candidates/index.tsx"),
    route("candidates/invitations", "routes/candidates/invitations.tsx"),
    route("results", "routes/results/index.tsx"),
    route("settings", "routes/settings/index.tsx"),
    route("settings/account", "routes/settings/account.tsx"),
    route("settings/billing", "routes/settings/billing.tsx"),
  ]),
  route("register",             "routes/auth/register.tsx"),
  route("login",                "routes/auth/login.tsx"),
  route("auth/logout",          "routes/auth/logout.tsx"),
  route("auth/google",          "routes/auth/google.tsx"),
  route("auth/google/callback", "routes/auth/google.callback.tsx"),
] satisfies RouteConfig;
