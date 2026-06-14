import React from "react"
import { Outlet, useLoaderData, useLocation } from "react-router"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "~/components/ui/sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb"
import { AppSidebar } from "~/components/app-sidebar"
import { capitalize } from "~/lib/utils"
import { requireUser } from "~/lib/auth/require-user"
import type { Route } from "./+types/protected"


export async function loader({ request }: Route.LoaderArgs) {
  const { user, profile } = await requireUser(request)
  return { user, profile }
}

export default function ProtectedLayout() {
  const { user, profile } = useLoaderData<typeof loader>()
  const { pathname } = useLocation()

  const segments = pathname.split("/").filter(Boolean)

  return (
    <SidebarProvider>
      <AppSidebar user={user} profile={profile} />
      <SidebarInset>
        <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Breadcrumb>
            <BreadcrumbList>
              {segments.map((seg, i) => {
                const isLast = i === segments.length - 1
                const href = "/" + segments.slice(0, i + 1).join("/")
                const label = capitalize(seg)

                return (
                  <React.Fragment key={href}>
                    <BreadcrumbItem>
                      {isLast ? (
                        <BreadcrumbPage>{label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink href={href}>{label}</BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {!isLast && <BreadcrumbSeparator />}
                  </React.Fragment>
                )
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  )
}
