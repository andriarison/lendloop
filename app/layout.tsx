import { ClerkProvider } from "@clerk/nextjs"
import { shadcn } from "@clerk/ui/themes"
import type { Metadata } from "next"
import { Geist_Mono, Instrument_Sans } from "next/font/google"
import type { ReactNode } from "react"

import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"
import { AuthProvider } from "@/features/auth/auth-provider"
import { SiteHeader } from "@/features/navigation/site-header"
import { cn } from "@/lib/utils"

import "./globals.css"

const fontSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: { default: "LendLoop", template: "%s | LendLoop" },
  description: "Borrow what you need. Lend what you don’t.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontSans.variable,
        fontMono.variable
      )}
    >
      <body>
        <ClerkProvider
          appearance={{ theme: shadcn }}
          signInFallbackRedirectUrl="/tools"
          signUpFallbackRedirectUrl="/tools"
        >
          <AuthProvider>
            <ThemeProvider>
              <Toaster>
                <SiteHeader />
                {children}
              </Toaster>
            </ThemeProvider>
          </AuthProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
