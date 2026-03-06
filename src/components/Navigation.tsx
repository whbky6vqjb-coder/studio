
'use client';

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Code2, LayoutDashboard, History, CreditCard, LogOut, Settings, ShieldAlert } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import { Logo } from "@/components/Logo"

const navItems = [
  { label: "Tableau de Bord", href: "/dashboard", icon: LayoutDashboard },
  { label: "Nouvelle Analyse", href: "/new-analysis", icon: Code2 },
  { label: "Historique", href: "/history", icon: History },
  { label: "Facturation", href: "/billing", icon: CreditCard },
  { label: "Admin IP", href: "/admin/ips", icon: ShieldAlert },
]

export function Navigation() {
  const pathname = usePathname()
  const auth = useAuth()
  const router = useRouter()

  if (pathname === "/" || pathname === "/login") return null

  const handleLogout = async () => {
    try {
      await signOut(auth)
      router.push('/')
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <nav className="fixed left-0 top-0 h-full w-64 border-r bg-card p-4 hidden md:flex flex-col">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
          <Logo size={24} />
        </div>
        <span className="font-headline font-bold text-xl tracking-tight">Repo-lens.com</span>
      </div>

      <div className="space-y-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group cursor-pointer",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                <Icon size={20} className={cn("transition-transform group-hover:scale-110")} />
                <span className="font-medium text-sm">{item.label}</span>
              </div>
            </Link>
          )
        })}
      </div>

      <div className="pt-4 border-t space-y-1">
        <Link href="/settings">
          <div className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all group cursor-pointer",
            pathname === "/settings" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          )}>
            <Settings size={20} />
            <span className="font-medium text-sm">Paramètres</span>
          </div>
        </Link>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-destructive hover:bg-destructive/10 transition-all group cursor-pointer"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">Déconnexion</span>
        </button>
      </div>
    </nav>
  )
}
