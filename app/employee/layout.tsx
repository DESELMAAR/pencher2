import { RouteGuard } from "@/components/route-guard"
import { EmployeeHeader } from "@/components/employee-header"

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <RouteGuard allowRoles={["EMPLOYEE", "ADMIN", "SUPER_ADMIN"]}>
      <div className="flex min-h-svh flex-col bg-background">
        <EmployeeHeader />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6">
          {children}
        </main>
      </div>
    </RouteGuard>
  )
}
