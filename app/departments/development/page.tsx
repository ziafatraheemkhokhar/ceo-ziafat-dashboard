"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import {
  Code2,
  GitBranch,
  GitPullRequest,
  Bug,
  Zap,
  Package,
  Activity,
  Layers
} from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts"

const codeQualityData = [
  { metric: "Maintainability", score: 87, color: "#10b981" },
  { metric: "Reliability", score: 92, color: "#3b82f6" },
  { metric: "Security", score: 85, color: "#f59e0b" },
  { metric: "Coverage", score: 78, color: "#8b5cf6" },
  { metric: "Duplication", score: 95, color: "#ef4444" }
]

const velocityData = [
  { sprint: "Sprint 1", planned: 80, completed: 75 },
  { sprint: "Sprint 2", planned: 85, completed: 88 },
  { sprint: "Sprint 3", planned: 90, completed: 85 },
  { sprint: "Sprint 4", planned: 85, completed: 92 },
  { sprint: "Sprint 5", planned: 95, completed: 98 },
  { sprint: "Sprint 6", planned: 100, completed: 95 }
]

const techStackData = [
  { name: "TypeScript", value: 35, color: "#3178c6" },
  { name: "Python", value: 25, color: "#3776ab" },
  { name: "Go", value: 20, color: "#00add8" },
  { name: "Java", value: 15, color: "#007396" },
  { name: "Other", value: 5, color: "#6b7280" }
]

const deploymentData = [
  { month: "Jan", deployments: 42, rollbacks: 2 },
  { month: "Feb", deployments: 45, rollbacks: 1 },
  { month: "Mar", deployments: 48, rollbacks: 3 },
  { month: "Apr", deployments: 52, rollbacks: 1 },
  { month: "May", deployments: 55, rollbacks: 2 },
  { month: "Jun", deployments: 58, rollbacks: 1 }
]

export default function DevelopmentPage() {
  const [devData, setDevData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5001/api/departments/development')
      .then(res => res.json())
      .then(data => {
        setDevData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching development data:', err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
          Development Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">
          Code quality, productivity, and technical metrics
        </p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Lines of Code"
          value={devData?.codeMetrics?.linesOfCode?.toLocaleString() || "485,000"}
          icon={<Code2 className="h-5 w-5" />}
          gradient="primary"
        />
        <StatCard
          title="Pull Requests"
          value={devData?.codeMetrics?.pullRequests || 380}
          change={12}
          changeLabel="this month"
          icon={<GitPullRequest className="h-5 w-5" />}
          gradient="success"
        />
        <StatCard
          title="Code Quality"
          value={`${Math.round((devData?.quality?.codeQualityScore || 0.87) * 100)}%`}
          change={5}
          changeLabel="improvement"
          icon={<Zap className="h-5 w-5" />}
          gradient="warning"
        />
        <StatCard
          title="Test Coverage"
          value={`${Math.round((devData?.quality?.testCoverage || 0.78) * 100)}%`}
          change={3}
          changeLabel="increase"
          icon={<Activity className="h-5 w-5" />}
          gradient="info"
        />
      </div>

      {/* Code Quality & Sprint Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Code Quality Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={codeQualityData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis type="number" domain={[0, 100]} stroke="#9ca3af" />
                <YAxis dataKey="metric" type="category" stroke="#9ca3af" width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="score" fill="#6366f1" radius={[0, 8, 8, 0]}>
                  {codeQualityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Sprint Velocity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={velocityData}>
                <defs>
                  <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="sprint" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Area
                  type="monotone"
                  dataKey="planned"
                  stroke="#8b5cf6"
                  fillOpacity={1}
                  fill="url(#colorPlanned)"
                />
                <Area
                  type="monotone"
                  dataKey="completed"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorCompleted)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tech Stack & Deployments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Technology Stack
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={techStackData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {techStackData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {techStackData.map((tech, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: tech.color }} />
                  <span className="text-sm">{tech.name}: {tech.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Deployment History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={deploymentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="deployments" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="rollbacks" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  dot={{ fill: "#ef4444", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Bugs</p>
                <p className="text-2xl font-bold">{devData?.quality?.bugs || 42}</p>
              </div>
              <Bug className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Commits</p>
                <p className="text-2xl font-bold">{devData?.codeMetrics?.commits?.toLocaleString() || "2,450"}</p>
              </div>
              <GitBranch className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tech Debt</p>
                <p className="text-2xl font-bold">{devData?.quality?.technicalDebt || 156} hrs</p>
              </div>
              <Layers className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Lead Time</p>
                <p className="text-2xl font-bold">{devData?.productivity?.leadTime || 3.2} days</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}