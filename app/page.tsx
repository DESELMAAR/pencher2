"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Clock, ArrowRight } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "@/components/theme-toggle"
import { buildSession, saveSession } from "@/lib/auth-session"
import { loginRequest } from "@/lib/backend-api"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogin(nextEmail: string, nextPassword: string) {
    try {
      setIsLoading(true)
      const response = await loginRequest(nextEmail, nextPassword)
      saveSession(buildSession(response.accessToken, response.role))
      if (response.role === "EMPLOYEE") {
        router.push("/employee")
      } else {
        router.push("/admin")
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="flex items-center justify-end p-4">
        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
              <Clock className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-balance">ClockFlow</h1>
            <p className="text-sm text-muted-foreground">
              Employee time tracking made simple
            </p>
          </div>

          {/* Login Card */}
          <Card className="shadow-xl shadow-primary/5 border-border/60">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Welcome back</CardTitle>
              <CardDescription>
                Sign in to your account to continue
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Form */}
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault()
                  void handleLogin(email, password)
                }}
              >
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Quick demo access
                  </span>
                </div>
              </div>

              {/* Quick Login Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-auto flex-col gap-1 py-4 border-primary/20 hover:bg-primary/5 hover:border-primary/40"
                  disabled={isLoading}
                  onClick={() => void handleLogin("employee@pencher.local", "employee123")}
                >
                  <span className="text-sm font-semibold">Employee</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    Punch screen <ArrowRight className="h-3 w-3" />
                  </span>
                </Button>
                <Button
                  className="h-auto flex-col gap-1 py-4"
                  disabled={isLoading}
                  onClick={() => void handleLogin("admin@pencher.local", "admin123")}
                >
                  <span className="text-sm font-semibold">Admin</span>
                  <span className="flex items-center gap-1 text-xs text-primary-foreground/80">
                    Dashboard <ArrowRight className="h-3 w-3" />
                  </span>
                </Button>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                Demo accounts use your seeded backend credentials
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
