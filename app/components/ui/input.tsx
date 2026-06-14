import * as React from "react"

import { cn } from "~/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-7 w-full min-w-0 rounded-md border border-input bg-input/20 px-2 py-0.5 text-sm transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs/relaxed file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 md:text-xs/relaxed dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function FloatingInput({
  label,
  id,
  className,
  containerClassName,
  type,
  ...props
}: React.ComponentProps<"input"> & { label: string; containerClassName?: string }) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-")

  return (
    <div className={cn("relative", containerClassName)}>
      <input
        id={inputId}
        type={type}
        placeholder=" "
        className={cn(
          "peer h-11 w-full min-w-0 rounded-md border border-input bg-input/20 px-2 pt-3 pb-1 text-sm outline-none transition-colors",
          "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
          "dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
          className
        )}
        {...props}
      />
      <label
        htmlFor={inputId}
        className={cn(
          "pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-sm text-muted-foreground transition-all",
          "peer-focus:top-0 peer-focus:text-xs peer-focus:text-foreground peer-focus:bg-background peer-focus:px-1",
          "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-background peer-[:not(:placeholder-shown)]:px-1"
        )}
      >
        {label}
      </label>
    </div>
  )
}

export { Input, FloatingInput }
