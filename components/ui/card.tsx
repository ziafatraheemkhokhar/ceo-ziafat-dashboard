"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "framer-motion"

interface CardProps extends HTMLMotionProps<"div"> {
  glass?: boolean
  hover?: boolean
  elevated?: boolean
  variant?: "default" | "executive" | "glass" | "outlined"
  size?: "sm" | "md" | "lg"
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass, hover, elevated, variant = "default", size = "md", ...props }, ref) => {
    const getVariantClasses = () => {
      switch (variant) {
        case "executive":
          return "card-executive"
        case "glass":
          return "glass-card"
        case "outlined":
          return "border-2 border-border bg-transparent hover:bg-card/50"
        default:
          return cn(
            "border bg-card text-card-foreground shadow-sm rounded-xl",
            elevated && "shadow-lg bg-card-elevated"
          )
      }
    }

    const getSizeClasses = () => {
      switch (size) {
        case "sm":
          return "rounded-lg"
        case "lg":
          return "rounded-2xl"
        default:
          return "rounded-xl"
      }
    }

    return (
      <motion.div
        ref={ref}
        className={cn(
          glass ? "glass-card" : getVariantClasses(),
          getSizeClasses(),
          hover && "card-hover",
          className
        )}
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1]
        }}
        {...props}
      />
    )
  }
)
Card.displayName = "Card"

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg"
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "p-4 space-y-1",
      md: "p-6 space-y-1.5",
      lg: "p-8 space-y-2"
    }

    return (
      <div
        ref={ref}
        className={cn("flex flex-col", sizeClasses[size], className)}
        {...props}
      />
    )
  }
)
CardHeader.displayName = "CardHeader"

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  size?: "sm" | "md" | "lg"
  level?: 1 | 2 | 3 | 4 | 5 | 6
}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "text-lg font-semibold",
      md: "text-xl font-semibold", 
      lg: "text-2xl font-semibold"
    }

    return (
      <h3
        ref={ref}
        className={cn(
          "leading-tight tracking-tight text-foreground",
          sizeClasses[size],
          className
        )}
        {...props}
      />
    )
  }
)
CardTitle.displayName = "CardTitle"

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: "sm" | "md" | "lg"
}

const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base"
    }

    return (
      <p
        ref={ref}
        className={cn(
          "text-muted-foreground leading-relaxed",
          sizeClasses[size],
          className
        )}
        {...props}
      />
    )
  }
)
CardDescription.displayName = "CardDescription"

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg"
  noPadding?: boolean
}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, size = "md", noPadding = false, ...props }, ref) => {
    if (noPadding) {
      return <div ref={ref} className={className} {...props} />
    }

    const sizeClasses = {
      sm: "p-4 pt-0",
      md: "p-6 pt-0",
      lg: "p-8 pt-0"
    }

    return (
      <div 
        ref={ref} 
        className={cn(sizeClasses[size], className)} 
        {...props} 
      />
    )
  }
)
CardContent.displayName = "CardContent"

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg"
  justify?: "start" | "center" | "end" | "between"
}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, size = "md", justify = "start", ...props }, ref) => {
    const sizeClasses = {
      sm: "p-4 pt-0",
      md: "p-6 pt-0", 
      lg: "p-8 pt-0"
    }

    const justifyClasses = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between"
    }

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3",
          sizeClasses[size],
          justifyClasses[justify],
          className
        )}
        {...props}
      />
    )
  }
)
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }