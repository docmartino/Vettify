import { redirect } from "react-router"
import { randomBytes } from "crypto"
import { getGoogleAuthUrl } from "~/lib/auth/google"
import type { Route } from "./+types/auth.google"

export async function loader({ request }: Route.LoaderArgs) {
  const state = randomBytes(16).toString("hex")
  const url = getGoogleAuthUrl(state)

  const headers = new Headers()
  headers.append("Set-Cookie", `google_oauth_state=${state}; HttpOnly; SameSite=Lax; Path=/; Max-Age=600`)

  return redirect(url, { headers })
}
