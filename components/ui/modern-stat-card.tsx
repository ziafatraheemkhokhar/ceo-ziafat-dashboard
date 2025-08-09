"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus, Eye, EyeOff } from "lucide-react"

interface ModernStatCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  gradient?: "executive" | "success" | "warning" | "danger" | "info"
  className?: string
  sensitive?: boolean
  trend?: "up" | "down" | "neutral"
  badge?: string
  loading?: boolean
}

export function ModernStatCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  gradient = "executive",
  className,
  sensitive = false,
  trend,
  badge,
  loading = false
}: ModernStatCardProps) {
  const [showSensitive, setShowSensitive] = React.useState(!sensitive)
  
  const getTrendIcon = () => {
    if (trend === "up" || (change && change > 0)) return <TrendingUp className="h-4 w-4" />
    if (trend === "down" || (change && change < 0)) return <TrendingDown className="h-4 w-4" />
    return <Minus className="h-4 w-4" />
  }
  
  const getTrendColor = () => {
    if (trend === "up" || (change && change > 0)) return "text-success"
    if (trend === "down" || (change && change < 0)) return "text-danger"
    return "text-muted-foreground"
  }
  
  const gradientClasses = {
    executive: "gradient-executive",
    success: "gradient-success-modern",
    warning: "gradient-warning-modern",
    danger: "gradient-danger-modern",
    info: "bg-gradient-to-br from-cyan-500 to-blue-600"
  }
  
  if (loading) {
    return (
      <div className={cn("executive-card executive-card-hover p-6", className)}>
        <div className="space-y-3">
          <div className="h-4 w-24 skeleton-modern" />
          <div className="h-8 w-32 skeleton-modern" />
          <div className="h-4 w-20 skeleton-modern" />
        </div>
      </div>
    )
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.01 }}
      className={cn("executive-card executive-card-hover relative overflow-hidden", className)}
    >
      {/* Background Gradient Effect */}
      <div className={cn(
        "absolute inset-0 opacity-5",
        gradientClasses[gradient]
      )} />
      
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 right-4">
          <span className="badge-executive badge-info text-xs">
            {badge}
          </span>
        </div>
      )}
      
      <div className="relative p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-3">
            {/* Title with icon */}
            <div className="flex items-center gap-2">
              {icon && (
                <div className={cn(
                  "p-2 rounded-xl",
                  gradientClasses[gradient],
                  "text-white shadow-lg"
                )}>
                  {icon}
                </div>
              )}
              <p className="stat-label">{title}</p>
            </div>
            
            {/* Value with sensitive toggle */}
            <div className="flex items-center gap-2">
              <AnimatePresence mode="wait">
                <motion.p
                  key={showSensitive ? "visible" : "hidden"}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="stat-value"
                >
                  {showSensitive ? value : "••••••"}
                </motion.p>
              </AnimatePresence>
              
              {sensitive && (
                <button
                  onClick={() => setShowSensitive(!showSensitive)}
                  className="p-1 hover:bg-muted rounded-lg transition-colors"
                  aria-label={showSensitive ? "Hide value" : "Show value"}
                >
                  {showSensitive ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </button>
              )}
            </div>
            
            {/* Change indicator */}
            {(change !== undefined || trend) && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className={cn("flex items-center gap-2", getTrendColor())}
              >
                <span className="flex items-center gap-1">
                  {getTrendIcon()}
                  {change !== undefined && (
                    <span className="font-semibold">
                      {change > 0 ? "+" : ""}{change}%
                    </span>
                  )}
                </span>
                {changeLabel && (
                  <span className="text-sm text-muted-foreground">
                    {changeLabel}
                  </span>
                )}
              </motion.div>
            )}
          </div>
        </div>
        
        {/* Progress bar */}
        {change !== undefined && (
          <div className="mt-4">
            <div className="h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(Math.abs(change) * 2, 100)}%` }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "h-full rounded-full",
                  change > 0 ? "bg-success" : "bg-danger"
                )}
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}