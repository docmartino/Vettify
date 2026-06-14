import { redirect } from "react-router"
import { eq } from "drizzle-orm"
import { db } from "~/db"
import { users, userProfiles, userOauthAccounts } from "~/db/schemas"
import { exchangeGoogleCode } from "~/lib/auth/google"
import { createSession, setSessionCookie } from "~/lib/auth/session"
import type { Route } from "./+types/auth.google.callback"

export async function loader({ request }: Route.LoaderArgs) {
  const url    = new URL(request.url)
  const code   = url.searchParams.get("code")
  const state  = url.searchParams.get("state")

  const cookie = request.headers.get("Cookie") ?? ""
  const match  = cookie.match(/(?:^|; )google_oauth_state=([^;]+)/)
  const savedState = match?.[1]

  if (!code || !state || state !== savedState) {
    return redirect("/login")
  }

  const googleUser = await exchangeGoogleCode(code)

  // Cherche un compte OAuth existant
  const [existing] = await db
    .select({ userId: userOauthAccounts.userId })
    .from(userOauthAccounts)
    .where(eq(userOauthAccounts.providerAccountId, googleUser.id))
    .limit(1)

  let userId: string

  if (existing) {
    userId = existing.userId
  } else {
    // Vérifie si l'email existe déjà → on lie le compte Google
    const [profile] = await db
      .select({ userId: userProfiles.userId })
      .from(userProfiles)
      .where(eq(userProfiles.email, googleUser.email))
      .limit(1)

    if (profile) {
      userId = profile.userId
    } else {
      // Nouveau user
      const [user] = await db
        .insert(users)
        .values({ name: googleUser.name })
        .returning({ id: users.id })

      await db.insert(userProfiles).values({
        userId:    user.id,
        email:     googleUser.email,
        firstName: googleUser.name,
        avatarUrl: googleUser.picture,
      })

      userId = user.id
    }

    await db.insert(userOauthAccounts).values({
      userId,
      provider:          "google",
      providerAccountId: googleUser.id,
    })
  }

  await db
    .update(userProfiles)
    .set({ avatarUrl: googleUser.picture })
    .where(eq(userProfiles.userId, userId))

  const token = await createSession(userId)
  const headers = new Headers()
  setSessionCookie(headers, token)
  headers.append("Set-Cookie", "google_oauth_state=; HttpOnly; Path=/; Max-Age=0")

  return redirect("/", { headers })
}
