import { redirect } from "react-router"
import { deleteSession, clearSessionCookie, getTokenFromRequest } from "~/lib/auth/session"
import type { Route } from "./+types/auth.logout"

export async function action({ request }: Route.ActionArgs) {
  const token = getTokenFromRequest(request)
  if (token) await deleteSession(token)

  const headers = new Headers()
  clearSessionCookie(headers)

  return redirect("/login", { headers })
}

export async function loader() {
  return redirect("/login")
}
