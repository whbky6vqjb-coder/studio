
import { Navigation } from "@/components/Navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 md:ml-64 p-4 lg:p-8">
        <div className="container mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
