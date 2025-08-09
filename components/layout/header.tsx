"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Moon, Sun, Bell, Search } from "lucide-react"
import { useTheme } from "next-themes"
import { format } from "date-fns"

interface HeaderProps {
  isMobile?: boolean
}

export function Header({ isMobile }: HeaderProps) {
  const { theme, setTheme } = useTheme()
  const [time, setTime] = React.useState(new Date())
  const [notifications] = React.useState(3) // Mock notification count
  const [searchFocused, setSearchFocused] = React.useState(false)

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.2
      }}
      className="fixed right-0 top-0 z-30 flex h-16 lg:h-18 w-full lg:w-[calc(100%-320px)] items-center justify-between border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 px-4 sm:px-6"
    >
      {/* Mobile/Tablet View */}
      <div className="lg:hidden flex items-center justify-between w-full ml-12">
        <div className="flex items-center gap-2">
          <h1 className="text-sm sm:text-base font-semibold">CEO Dashboard</h1>
        </div>
        <div className="flex items-center gap-2">
          <motion.button 
            className="relative p-2 rounded-lg hover:bg-accent transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
            {notifications > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                {notifications}
              </span>
            )}
          </motion.button>
          <motion.button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg hover:bg-accent transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
            ) : (
              <Moon className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden lg:flex items-center justify-between w-full">
        <div className="flex items-center gap-6">
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
            <input
              type="text"
              placeholder="Search dashboards, metrics, or insights..."
              className="h-11 w-64 xl:w-80 rounded-xl border-0 bg-card/50 pl-12 pr-4 text-sm placeholder:text-muted-foreground backdrop-blur-sm transition-all duration-200 focus:bg-card focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-0"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </motion.div>
          
          {/* Quick Actions - Desktop only */}
          <motion.div 
            className="hidden xl:flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="text-overline text-muted-foreground">Quick Actions</div>
            <div className="h-4 w-px bg-border" />
          </motion.div>
        </div>

        <div className="flex items-center gap-4 lg:gap-6">
          {/* Date & Time - Desktop only */}
          <motion.div 
            className="hidden xl:block text-right"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="font-semibold text-sm text-foreground">{format(time, "EEEE, MMMM d")}</p>
            <p className="text-numeric text-xs text-muted-foreground">{format(time, "h:mm:ss a")}</p>
          </motion.div>

          <div className="hidden xl:block h-8 w-px bg-border" />

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <motion.button 
              className="relative p-2 lg:p-3 rounded-xl hover:bg-accent transition-colors focus-ring group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Bell className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              {notifications > 0 && (
                <motion.span 
                  className="absolute -right-1 -top-1 flex h-4 w-4 lg:h-5 lg:w-5 items-center justify-center rounded-full bg-destructive text-[10px] lg:text-xs font-bold text-destructive-foreground"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, delay: 0.8 }}
                >
                  {notifications}
                </motion.span>
              )}
            </motion.button>

            <motion.button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 lg:p-3 rounded-xl hover:bg-accent transition-colors focus-ring group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === "dark" ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                ) : (
                  <Moon className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                )}
              </motion.div>
            </motion.button>

            {/* User Avatar */}
            <motion.div
              className="h-8 w-8 lg:h-10 lg:w-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-primary-foreground font-semibold text-xs lg:text-sm shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              CEO
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}