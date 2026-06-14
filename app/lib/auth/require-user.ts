import { redirect } from "react-router"
import { getTokenFromRequest, getSessionUser } from "./session"

export async function requireUser(request: Request) {
  const token = getTokenFromRequest(request)
  if (!token) throw redirect("/login")

  const session = await getSessionUser(token)
  if (!session) throw redirect("/login")

  return session
}
