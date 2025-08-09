"use client"

import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import {
  Briefcase,
  Clock,
  DollarSign,
  Users,
  Calendar,
  AlertCircle,
  CheckCircle,
  XCircle,
  Timer
} from "lucide-react"
import { cn, formatCurrency, formatPercentage } from "@/lib/utils"

const projects = [
  {
    id: "1",
    name: "E-Commerce Platform",
    client: "RetailCorp",
    status: "in-progress",
    health: "good",
    progress: 72,
    budget: { allocated: 250000, spent: 180000 },
    team: ["John Doe", "Jane Smith", "Bob Johnson", "Alice Brown"],
    deadline: "2024-03-15",
    priority: "high",
    tasks: { completed: 145, total: 201 }
  },
  {
    id: "2",
    name: "Mobile Banking App",
    client: "FinanceBank",
    status: "in-progress",
    health: "at-risk",
    progress: 45,
    budget: { allocated: 380000, spent: 320000 },
    team: ["Charlie Wilson", "David Lee", "Emma Davis"],
    deadline: "2024-02-28",
    priority: "critical",
    tasks: { completed: 78, total: 173 }
  },
  {
    id: "3",
    name: "Analytics Dashboard",
    client: "DataCorp",
    status: "in-progress",
    health: "good",
    progress: 89,
    budget: { allocated: 120000, spent: 95000 },
    team: ["Frank Miller", "Grace Taylor", "Henry Anderson"],
    deadline: "2024-01-31",
    priority: "medium",
    tasks: { completed: 156, total: 175 }
  },
  {
    id: "4",
    name: "Healthcare Portal",
    client: "MediCare Plus",
    status: "planning",
    health: "good",
    progress: 15,
    budget: { allocated: 450000, spent: 45000 },
    team: ["Ivy Chen", "Jack Wilson", "Kate Brown"],
    deadline: "2024-05-30",
    priority: "high",
    tasks: { completed: 12, total: 80 }
  },
  {
    id: "5",
    name: "AI Chatbot Integration",
    client: "TechStartup Inc",
    status: "in-progress",
    health: "delayed",
    progress: 35,
    budget: { allocated: 85000, spent: 65000 },
    team: ["Liam Davis", "Mia Johnson"],
    deadline: "2024-02-15",
    priority: "medium",
    tasks: { completed: 28, total: 80 }
  }
]

const getHealthColor = (health: string) => {
  switch (health) {
    case "good": return "text-green-500"
    case "at-risk": return "text-amber-500"
    case "delayed": return "text-red-500"
    default: return "text-gray-500"
  }
}

const getHealthIcon = (health: string) => {
  switch (health) {
    case "good": return <CheckCircle className="h-5 w-5" />
    case "at-risk": return <AlertCircle className="h-5 w-5" />
    case "delayed": return <XCircle className="h-5 w-5" />
    default: return <Timer className="h-5 w-5" />
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "critical": return "bg-red-500/10 text-red-500 border-red-500/20"
    case "high": return "bg-amber-500/10 text-amber-500 border-amber-500/20"
    case "medium": return "bg-blue-500/10 text-blue-500 border-blue-500/20"
    case "low": return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    default: return "bg-gray-500/10 text-gray-500 border-gray-500/20"
  }
}

export default function ProjectsPage() {
  const totalProjects = projects.length
  const onTrackProjects = projects.filter(p => p.health === "good").length
  const atRiskProjects = projects.filter(p => p.health === "at-risk").length
  const delayedProjects = projects.filter(p => p.health === "delayed").length
  const totalBudget = projects.reduce((sum, p) => sum + p.budget.allocated, 0)
  const totalSpent = projects.reduce((sum, p) => sum + p.budget.spent, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold gradient-success bg-clip-text text-transparent">
          Project Command Center
        </h1>
        <p className="text-muted-foreground mt-2">
          Monitor and manage all active projects
        </p>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Projects"
          value={totalProjects}
          icon={<Briefcase className="h-5 w-5" />}
          gradient="primary"
        />
        <StatCard
          title="On Track"
          value={onTrackProjects}
          icon={<CheckCircle className="h-5 w-5" />}
          gradient="success"
        />
        <StatCard
          title="At Risk"
          value={atRiskProjects}
          icon={<AlertCircle className="h-5 w-5" />}
          gradient="warning"
        />
        <StatCard
          title="Delayed"
          value={delayedProjects}
          icon={<XCircle className="h-5 w-5" />}
          gradient="danger"
        />
        <StatCard
          title="Budget Usage"
          value={formatPercentage(totalSpent / totalBudget)}
          icon={<DollarSign className="h-5 w-5" />}
          gradient="info"
        />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card glass hover className="h-full">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{project.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{project.client}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium border",
                      getPriorityColor(project.priority)
                    )}>
                      {project.priority.toUpperCase()}
                    </span>
                    <div className={cn("flex items-center gap-1", getHealthColor(project.health))}>
                      {getHealthIcon(project.health)}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={cn(
                        "h-full rounded-full",
                        project.health === "good" && "gradient-success",
                        project.health === "at-risk" && "gradient-warning",
                        project.health === "delayed" && "gradient-error"
                      )}
                    />
                  </div>
                </div>

                {/* Budget */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Budget</p>
                    <p className="font-semibold">{formatCurrency(project.budget.allocated)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Spent</p>
                    <p className="font-semibold">{formatCurrency(project.budget.spent)}</p>
                  </div>
                </div>

                {/* Tasks */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">
                      {project.tasks.completed} / {project.tasks.total} tasks
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {new Date(project.deadline).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Team */}
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div className="flex -space-x-2">
                    {project.team.slice(0, 3).map((member, idx) => (
                      <div
                        key={idx}
                        className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-background flex items-center justify-center text-xs font-medium text-white"
                      >
                        {member.split(" ").map(n => n[0]).join("")}
                      </div>
                    ))}
                    {project.team.length > 3 && (
                      <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                        +{project.team.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Timeline View */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Project Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {projects.map((project, index) => (
              <div key={project.id} className="flex items-center gap-4 mb-6 last:mb-0">
                <div className="flex-shrink-0 w-32 text-right">
                  <p className="text-sm font-medium">{project.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(project.deadline).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex-1">
                  <div className="h-8 bg-muted rounded-full overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }}
                      className={cn(
                        "h-full rounded-full",
                        project.health === "good" && "gradient-success",
                        project.health === "at-risk" && "gradient-warning",
                        project.health === "delayed" && "gradient-error"
                      )}
                    />
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-medium">
                      {project.progress}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}