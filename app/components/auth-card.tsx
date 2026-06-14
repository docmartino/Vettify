import { useState } from "react"
import { Form } from "react-router"

interface AuthCardProps {
  initialTab: "login" | "register"
  loginError?: string
  registerError?: string
}

export function AuthCard({ initialTab, loginError, registerError }: AuthCardProps) {
  const [showRegister, setShowRegister] = useState(initialTab === "register")

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm" style={{ perspective: "1200px" }}>
        <div
          className="relative transition-transform duration-500 ease-in-out"
          style={{
            transformStyle: "preserve-3d",
            transform: showRegister ? "rotateY(0deg)" : "rotateY(180deg)",
          }}
        >
          {/* FRONT : Register */}
          <div
            className="rounded-2xl border border-border bg-card shadow-sm"
            style={{ backfaceVisibility: "hidden" }}
          >
            <CardContent>
              <h1 className="text-lg font-semibold text-foreground">Create an account</h1>

              <Form method="post" action="/register" className="space-y-3">
                <Field label="Username" name="name" type="text" />
                <Field label="Email" name="email" type="email" />
                <Field label="Password" name="password" type="password" minLength={8} />
                {registerError && <ErrorBanner message={registerError} />}
                <SubmitButton>Create account</SubmitButton>
              </Form>

              <Divider />
              <GoogleButton />

              <p className="text-center text-xs text-muted-foreground">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setShowRegister(false)}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Sign in
                </button>
              </p>
            </CardContent>
          </div>

          {/* BACK : Login */}
          <div
            className="absolute inset-0 rounded-2xl border border-border bg-card shadow-sm"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <CardContent>
              <h1 className="text-lg font-semibold text-foreground">Sign in</h1>

              <Form method="post" action="/login" className="space-y-3">
                <Field label="Username" name="username" type="text" />
                <Field label="Password" name="password" type="password" />
                {loginError && <ErrorBanner message={loginError} />}
                <SubmitButton>Sign in</SubmitButton>
              </Form>

              <Divider />
              <GoogleButton />

              <p className="text-center text-xs text-muted-foreground">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setShowRegister(true)}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Sign up
                </button>
              </p>
            </CardContent>
          </div>
        </div>
      </div>
    </div>
  )
}

function CardContent({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-5 p-6">{children}</div>
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{message}</p>
  )
}

function SubmitButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="mt-1 w-full rounded-lg bg-primary py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
    >
      {children}
    </button>
  )
}

function Divider() {
  return (
    <div className="relative flex items-center gap-3">
      <div className="h-px flex-1 bg-border" />
      <span className="text-xs text-muted-foreground">or</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  )
}

function GoogleButton() {
  return (
    <a
      href="/auth/google"
      className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
    >
      <GoogleIcon />
      Continue with Google
    </a>
  )
}

function Field({
  label,
  name,
  type,
  minLength,
}: {
  label: string
  name: string
  type: string
  minLength?: number
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required
        minLength={minLength}
        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/20"
      />
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}
