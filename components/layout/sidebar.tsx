"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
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
  ChevronRight,
  Activity,
  TrendingUp
} from "lucide-react"

const menuItems = [
  {
    title: "Executive Overview",
    icon: LayoutDashboard,
    href: "/",
    gradient: "gradient-primary"
  },
  {
    title: "Projects",
    icon: Briefcase,
    href: "/projects",
    gradient: "gradient-success"
  },
  {
    title: "HR Analytics",
    icon: Users,
    href: "/departments/hr",
    gradient: "gradient-info"
  },
  {
    title: "Development",
    icon: Code2,
    href: "/departments/development",
    gradient: "gradient-primary"
  },
  {
    title: "Quality Assurance",
    icon: TestTube,
    href: "/departments/qa",
    gradient: "gradient-warning"
  },
  {
    title: "DevOps",
    icon: Server,
    href: "/departments/devops",
    gradient: "gradient-success"
  },
  {
    title: "Project Management",
    icon: BarChart3,
    href: "/departments/pm",
    gradient: "gradient-info"
  },
  {
    title: "Marketing",
    icon: Megaphone,
    href: "/departments/marketing",
    gradient: "gradient-error"
  },
  {
    title: "Real-time Monitor",
    icon: Activity,
    href: "/monitor",
    gradient: "gradient-warning"
  },
  {
    title: "Analytics",
    icon: TrendingUp,
    href: "/analytics",
    gradient: "gradient-primary"
  }
]

export function Sidebar() {
  const [collapsed, setCollapsed] = React.useState(false)
  const pathname = usePathname()

  return (
    <motion.aside
      initial={{ x: -300, opacity: 0 }}
      animate={{ 
        x: 0, 
        opacity: 1,
        width: collapsed ? 80 : 320 
      }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 30,
        opacity: { duration: 0.3 }
      }}
      className="fixed left-0 top-0 z-40 h-screen border-r border-border/50 bg-card/95 backdrop-blur-xl supports-[backdrop-filter]:bg-card/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-18 items-center justify-between border-b border-border/50 px-6 py-4">
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="relative">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg">
                    <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-success border-2 border-card" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-foreground">CEO Dashboard</h1>
                  <p className="text-caption text-muted-foreground">Executive Suite</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-xl hover:bg-accent transition-colors focus-ring"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: collapsed ? 0 : 180 }}
              transition={{ duration: 0.2 }}
            >
              {collapsed ? (
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronLeft className="h-5 w-5 text-muted-foreground" />
              )}
            </motion.div>
          </motion.button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto scrollbar-thin p-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  delay: index * 0.05,
                  duration: 0.3,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200",
                    "hover:bg-accent/50 focus-ring",
                    isActive ? "bg-primary/10 text-primary shadow-sm" : "text-foreground hover:text-foreground"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 relative",
                      isActive 
                        ? `${item.gradient} text-white shadow-lg` 
                        : "bg-muted group-hover:bg-accent text-muted-foreground group-hover:text-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-lg bg-white/20"
                        layoutId="activeIndicator"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </div>
                  <AnimatePresence mode="wait">
                    {!collapsed && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1"
                      >
                        <span className={cn(
                          "font-medium text-sm transition-colors",
                          isActive ? "text-primary" : "group-hover:text-foreground"
                        )}>
                          {item.title}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Active indicator bar */}
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-primary"
                      layoutId="sidebarIndicator"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            )
          })}
        </nav>

        <div className="border-t border-border/50 p-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link
              href="/settings"
              className={cn(
                "group relative flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200",
                "hover:bg-accent/50 focus-ring text-muted-foreground hover:text-foreground"
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted group-hover:bg-accent transition-all duration-200">
                <Settings className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              </div>
              <AnimatePresence mode="wait">
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium text-sm"
                  >
                    Settings
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.aside>
  )
}