"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence, LayoutGroup } from "framer-motion"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Code2,
  TestTube,
  Server,
  BarChart3,
  Megaphone,
  Settings,
  ChevronLeft,
  Activity,
  TrendingUp,
  Bell,
  Search,
  Home,
  X
} from "lucide-react"

const menuItems = [
  {
    id: "overview",
    title: "Executive Overview",
    icon: Home,
    href: "/",
    gradient: "gradient-executive",
    badge: null
  },
  {
    id: "projects",
    title: "Projects",
    icon: Briefcase,
    href: "/projects",
    gradient: "gradient-success-modern",
    badge: "42"
  },
  {
    id: "separator-departments",
    type: "separator",
    label: "DEPARTMENTS"
  },
  {
    id: "hr",
    title: "HR Analytics",
    icon: Users,
    href: "/departments/hr",
    gradient: "bg-gradient-to-br from-blue-500 to-cyan-600",
    badge: null
  },
  {
    id: "development",
    title: "Development",
    icon: Code2,
    href: "/departments/development",
    gradient: "gradient-executive",
    badge: "3"
  },
  {
    id: "qa",
    title: "Quality Assurance",
    icon: TestTube,
    href: "/departments/qa",
    gradient: "gradient-warning-modern",
    badge: null
  },
  {
    id: "devops",
    title: "DevOps",
    icon: Server,
    href: "/departments/devops",
    gradient: "gradient-success-modern",
    badge: null
  },
  {
    id: "pm",
    title: "Project Management",
    icon: BarChart3,
    href: "/departments/pm",
    gradient: "bg-gradient-to-br from-purple-500 to-pink-600",
    badge: null
  },
  {
    id: "marketing",
    title: "Marketing",
    icon: Megaphone,
    href: "/departments/marketing",
    gradient: "gradient-danger-modern",
    badge: null
  },
  {
    id: "separator-insights",
    type: "separator",
    label: "INSIGHTS"
  },
  {
    id: "monitor",
    title: "Real-time Monitor",
    icon: Activity,
    href: "/monitor",
    gradient: "gradient-warning-modern",
    badge: "LIVE",
    badgeType: "pulse"
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: TrendingUp,
    href: "/analytics",
    gradient: "gradient-executive",
    badge: null
  }
]

interface ModernSidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function ModernSidebar({ isOpen = false, onClose }: ModernSidebarProps) {
  const [collapsed, setCollapsed] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const pathname = usePathname()
  const [isMobile, setIsMobile] = React.useState(false)

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const filteredItems = menuItems.filter(item => {
    if (item.type === "separator") return true
    if (!searchQuery) return true
    return item.title?.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const handleLinkClick = () => {
    if (onClose && isMobile) {
      onClose()
    }
  }

  const sidebarVisible = isMobile ? isOpen : true

  return (
    <>
      <motion.aside
        initial={{ x: -320 }}
        animate={{ 
          x: sidebarVisible ? 0 : -320,
          width: collapsed ? 80 : 320 
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-surface dark:bg-surface-secondary border-r border-border/50"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-[72px] items-center justify-between border-b border-border/50 px-4 sm:px-6">
            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-3"
                >
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl gradient-executive shadow-lg flex items-center justify-center">
                    <LayoutDashboard className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div className="hidden sm:block">
                    <h1 className="text-base sm:text-lg font-bold">CEO Dashboard</h1>
                    <p className="text-xs text-muted-foreground">Executive Suite</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="flex items-center gap-2">
              {/* Collapse button - desktop only */}
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="hidden lg:flex rounded-xl p-2 hover:bg-muted transition-colors"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <motion.div
                  animate={{ rotate: collapsed ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.div>
              </button>
              
              {/* Close button - mobile only */}
              <button
                onClick={onClose}
                className="lg:hidden rounded-xl p-2 hover:bg-muted transition-colors"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Search */}
          {!collapsed && (
            <div className="p-3 sm:p-4 border-b border-border/50">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-executive pl-10 py-2 text-sm w-full"
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto scrollbar-modern p-2 sm:p-3">
            <LayoutGroup>
              {filteredItems.map((item, index) => {
                if (item.type === "separator") {
                  return !collapsed ? (
                    <div key={item.id} className="mt-4 sm:mt-6 mb-2 px-3">
                      <p className="text-overline text-xs sm:text-sm">{item.label}</p>
                    </div>
                  ) : (
                    <div key={item.id} className="my-2 h-px bg-border/50" />
                  )
                }

                const Icon = item.icon!
                const isActive = pathname === item.href
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href!}
                      onClick={handleLinkClick}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-xl px-2 sm:px-3 py-2 sm:py-2.5 transition-all",
                        "hover:bg-muted/50",
                        isActive && "bg-muted"
                      )}
                    >
                      {/* Active Indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 h-6 sm:h-8 w-1 rounded-r-full bg-primary"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      
                      {/* Icon */}
                      <div
                        className={cn(
                          "flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all",
                          isActive ? item.gradient : "bg-muted group-hover:bg-muted/80"
                        )}
                      >
                        <Icon className={cn(
                          "h-4 w-4 sm:h-5 sm:w-5 transition-colors",
                          isActive ? "text-white" : "text-foreground"
                        )} />
                      </div>
                      
                      {/* Label & Badge */}
                      <AnimatePresence mode="wait">
                        {!collapsed && (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="flex flex-1 items-center justify-between"
                          >
                            <span className={cn(
                              "text-sm sm:text-base font-medium transition-colors",
                              isActive ? "text-primary" : "text-foreground"
                            )}>
                              {item.title}
                            </span>
                            
                            {item.badge && (
                              <span className={cn(
                                "badge-executive text-xs",
                                item.badgeType === "pulse" 
                                  ? "badge-danger animate-pulse" 
                                  : "badge-info"
                              )}>
                                {item.badge}
                              </span>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Link>
                  </motion.div>
                )
              })}
            </LayoutGroup>
          </nav>

          {/* Footer */}
          <div className="border-t border-border/50 p-3 sm:p-4">
            <Link
              href="/settings"
              onClick={handleLinkClick}
              className="flex items-center gap-3 rounded-xl px-2 sm:px-3 py-2 sm:py-2.5 hover:bg-muted transition-colors"
            >
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-muted">
                <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              {!collapsed && (
                <div className="flex-1">
                  <p className="text-sm sm:text-base font-medium">Settings</p>
                  <p className="text-xs text-muted-foreground">System preferences</p>
                </div>
              )}
            </Link>
            
            {!collapsed && (
              <div className="mt-3 sm:mt-4 p-2 sm:p-3 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Bell className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                  <p className="text-xs sm:text-sm font-medium">System Status</p>
                </div>
                <p className="text-xs text-muted-foreground">All systems operational</p>
                <div className="mt-2 flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-1 flex-1 rounded-full bg-success" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  )
}