import { data, redirect, useActionData } from "react-router"
import { eq } from "drizzle-orm"
import { db } from "~/db"
import { users, userPasswords } from "~/db/schemas"
import { verifyPassword } from "~/lib/auth/password"
import { createSession, setSessionCookie } from "~/lib/auth/session"
import { AuthCard } from "~/components/auth-card"
import type { Route } from "./+types/auth.login"

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData()
  const username = String(form.get("username") ?? "").trim()
  const password = String(form.get("password") ?? "")

  if (!username || !password) {
    return data({ error: "Username and password are required." }, { status: 400 })
  }

  const [user] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.name, username))
    .limit(1)

  if (!user) {
    return data({ error: "Invalid username or password." }, { status: 401 })
  }

  const [pw] = await db
    .select({ hash: userPasswords.hash })
    .from(userPasswords)
    .where(eq(userPasswords.userId, user.id))
    .limit(1)

  if (!pw || !(await verifyPassword(password, pw.hash))) {
    return data({ error: "Invalid username or password." }, { status: 401 })
  }

  const token = await createSession(user.id)
  const headers = new Headers()
  setSessionCookie(headers, token)

  return redirect("/", { headers })
}

export default function LoginPage() {
  const actionData = useActionData<typeof action>()
  return <AuthCard initialTab="login" loginError={actionData?.error} />
}
