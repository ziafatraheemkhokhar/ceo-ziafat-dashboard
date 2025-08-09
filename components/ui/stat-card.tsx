"use client"

import * as React from "react"
import { Card, CardContent } from "./card"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { TrendingUp, TrendingDown, Minus, Eye, EyeOff } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  gradient?: "primary" | "success" | "warning" | "danger" | "info"
  className?: string
  loading?: boolean
  sensitive?: boolean
  description?: string
  trend?: "up" | "down" | "neutral"
  size?: "sm" | "md" | "lg"
}

export function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  gradient = "primary",
  className,
  loading = false,
  sensitive = false,
  description,
  trend,
  size = "md"
}: StatCardProps) {
  const [isVisible, setIsVisible] = React.useState(!sensitive)
  const [isHovered, setIsHovered] = React.useState(false)

  const getTrendIcon = () => {
    if (trend) {
      switch (trend) {
        case "up": return <TrendingUp className="h-4 w-4" />
        case "down": return <TrendingDown className="h-4 w-4" />
        case "neutral": return <Minus className="h-4 w-4" />
      }
    }
    
    if (change === undefined) return null
    if (change > 0) return <TrendingUp className="h-4 w-4" />
    if (change < 0) return <TrendingDown className="h-4 w-4" />
    return <Minus className="h-4 w-4" />
  }

  const getTrendColor = () => {
    if (trend) {
      switch (trend) {
        case "up": return "text-success"
        case "down": return "text-destructive"
        case "neutral": return "text-muted-foreground"
      }
    }
    
    if (change === undefined) return ""
    if (change > 0) return "text-success"
    if (change < 0) return "text-destructive"
    return "text-muted-foreground"
  }

  const sizeClasses = {
    sm: "p-3 sm:p-4",
    md: "p-4 sm:p-6", 
    lg: "p-6 sm:p-8"
  }

  const valueClasses = {
    sm: "text-xl sm:text-2xl",
    md: "text-2xl sm:text-3xl",
    lg: "text-3xl sm:text-4xl"
  }

  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12"
  }

  if (loading) {
    return (
      <Card className={cn("card-executive", className)}>
        <CardContent className={sizeClasses[size]}>
          <div className="space-y-3">
            <div className="skeleton h-4 w-20" />
            <div className="skeleton h-8 w-24" />
            <div className="skeleton h-4 w-16" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card 
      className={cn(
        "card-executive group relative overflow-hidden transition-all duration-300",
        isHovered && "shadow-xl border-primary/20",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Gradient */}
      <div
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-300",
          `gradient-${gradient}`,
          isHovered && "opacity-[0.02]"
        )}
      />
      
      {/* Shimmer Effect on Hover */}
      <div className={cn(
        "shimmer absolute inset-0 opacity-0 transition-opacity duration-300",
        isHovered && "opacity-100"
      )} />

      <CardContent className={sizeClasses[size]}>
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-2">
            {/* Title with Description */}
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium text-muted-foreground">{title}</p>
              {description && (
                <p className="text-[10px] sm:text-xs text-muted-foreground">{description}</p>
              )}
            </div>

            {/* Value Display */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 25,
                delay: 0.1 
              }}
            >
              <AnimatePresence mode="wait">
                {sensitive && !isVisible ? (
                  <motion.p
                    key="hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={cn("font-bold text-numeric", valueClasses[size])}
                  >
                    ••••••
                  </motion.p>
                ) : (
                  <motion.p
                    key="visible"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={cn("font-bold text-numeric", valueClasses[size])}
                  >
                    {value}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Change Indicator */}
            {(change !== undefined || trend) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={cn(
                  "flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-medium",
                  getTrendColor()
                )}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 400, 
                    delay: 0.3 
                  }}
                  className="scale-75 sm:scale-100"
                >
                  {getTrendIcon()}
                </motion.div>
                {change !== undefined && (
                  <>
                    <span className="text-numeric">
                      {change > 0 ? "+" : ""}{change}%
                    </span>
                    {changeLabel && (
                      <span className="text-muted-foreground font-normal">
                        {changeLabel}
                      </span>
                    )}
                  </>
                )}
              </motion.div>
            )}
          </div>

          {/* Icon Section */}
          <div className="flex flex-col items-end gap-2">
            {sensitive && (
              <motion.button
                onClick={() => setIsVisible(!isVisible)}
                className="btn-ghost p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isVisible ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </motion.button>
            )}

            {icon && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className={cn(
                  "flex items-center justify-center rounded-xl bg-gradient-to-br transition-all duration-300",
                  iconSizes[size],
                  gradient === "primary" && "from-primary/10 to-primary/5 text-primary",
                  gradient === "success" && "from-success/10 to-success/5 text-success",
                  gradient === "warning" && "from-warning/10 to-warning/5 text-warning",
                  gradient === "danger" && "from-destructive/10 to-destructive/5 text-destructive",
                  gradient === "info" && "from-chart-6/10 to-chart-6/5 text-chart-6",
                  isHovered && "scale-110 shadow-lg"
                )}
              >
                {React.cloneElement(icon as React.ReactElement, {
                  className: cn(
                    "transition-all duration-300",
                    size === "sm" ? "h-4 w-4" : size === "md" ? "h-5 w-5" : "h-6 w-6"
                  )
                })}
              </motion.div>
            )}
          </div>
        </div>

        {/* Interactive Border */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-primary-light"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ originX: 0 }}
        />
      </CardContent>
    </Card>
  )
}