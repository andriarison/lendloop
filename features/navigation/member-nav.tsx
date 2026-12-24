"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { useCurrentUser } from "@/features/auth/use-current-user"
import { PendingRequestsBadge } from "@/features/loans/pending-requests-badge"

const INCOMING_HREF = "/incoming"
const MEMBER_LINKS = [
  { href: "/tools", label: "Browse tools" },
  { href: "/listings", label: "My listings" },
  { href: "/requests", label: "My requests" },
  { href: INCOMING_HREF, label: "Incoming requests" },
]
const ADMIN_LINK = { href: "/admin", label: "Admin" }

export function MemberNav() {
  const pathname = usePathname()
  const user = useCurrentUser()
  const links =
    user?.role === "admin" ? [...MEMBER_LINKS, ADMIN_LINK] : MEMBER_LINKS

  return (
    <nav aria-label="Main" className="flex flex-wrap gap-1">
      {links.map(({ href, label }) => {
        const isCurrent = pathname === href
        return (
          <Button
            key={href}
            variant={isCurrent ? "secondary" : "ghost"}
            nativeButton={false}
            render={
              <Link href={href} aria-current={isCurrent ? "page" : undefined} />
            }
          >
            {label}
            {href === INCOMING_HREF && <PendingRequestsBadge />}
          </Button>
        )
      })}
    </nav>
  )
}
