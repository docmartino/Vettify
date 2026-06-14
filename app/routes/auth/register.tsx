import { data, redirect, useActionData } from "react-router"
import { eq } from "drizzle-orm"
import { db } from "~/db"
import { users, userPasswords, userProfiles } from "~/db/schemas"
import { hashPassword } from "~/lib/auth/password"
import { createSession, setSessionCookie } from "~/lib/auth/session"
import { AuthCard } from "~/components/auth-card"
import type { Route } from "./+types/auth.register"

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData()
  const name      = String(form.get("name") ?? "").trim()
  const email     = String(form.get("email") ?? "").trim().toLowerCase()
  const password  = String(form.get("password") ?? "")

  if (!name || !email || !password) {
    return data({ error: "All fields are required." }, { status: 400 })
  }
  if (password.length < 8) {
    return data({ error: "Password must be at least 8 characters." }, { status: 400 })
  }

  const existing = await db
    .select({ id: userProfiles.userId })
    .from(userProfiles)
    .where(eq(userProfiles.email, email))
    .limit(1)

  if (existing.length > 0) {
    return data({ error: "An account with this email already exists." }, { status: 409 })
  }

  const [user] = await db.insert(users).values({ name }).returning({ id: users.id })

  await Promise.all([
    db.insert(userProfiles).values({ userId: user.id, email, firstName: name }),
    db.insert(userPasswords).values({ userId: user.id, hash: await hashPassword(password) }),
  ])

  const token = await createSession(user.id)
  const headers = new Headers()
  setSessionCookie(headers, token)

  return redirect("/", { headers })
}

export default function RegisterPage() {
  const actionData = useActionData<typeof action>()
  return <AuthCard initialTab="register" registerError={actionData?.error} />
}
