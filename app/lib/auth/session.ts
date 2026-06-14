import { randomBytes } from "crypto"
import { eq } from "drizzle-orm"
import { db } from "~/db"
import { userSessions, users, userProfiles } from "~/db/schemas"

const SESSION_COOKIE = "session_token"
const SESSION_DURATION_DAYS = 30

export function generateToken(): string {
  return randomBytes(32).toString("hex")
}

export async function createSession(userId: string): Promise<string> {
  const token = generateToken()
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + SESSION_DURATION_DAYS)

  await db.insert(userSessions).values({ userId, token, expiresAt })

  return token
}

export async function getSessionUser(token: string) {
  const [row] = await db
    .select({ user: users, profile: userProfiles })
    .from(userSessions)
    .innerJoin(users, eq(userSessions.userId, users.id))
    .leftJoin(userProfiles, eq(userProfiles.userId, users.id))
    .where(eq(userSessions.token, token))
    .limit(1)

  if (!row) return null
  if (new Date(row.user.deletedAt ?? Infinity) < new Date()) return null

  return row
}

export async function deleteSession(token: string): Promise<void> {
  await db.delete(userSessions).where(eq(userSessions.token, token))
}

export function setSessionCookie(headers: Headers, token: string): void {
  const expires = new Date()
  expires.setDate(expires.getDate() + SESSION_DURATION_DAYS)

  headers.append(
    "Set-Cookie",
    `${SESSION_COOKIE}=${token}; HttpOnly; SameSite=Lax; Path=/; Expires=${expires.toUTCString()}`,
  )
}

export function clearSessionCookie(headers: Headers): void {
  headers.append(
    "Set-Cookie",
    `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
  )
}

export function getTokenFromRequest(request: Request): string | null {
  const cookie = request.headers.get("Cookie") ?? ""
  const match = cookie.match(new RegExp(`(?:^|; )${SESSION_COOKIE}=([^;]+)`))
  return match?.[1] ?? null
}
