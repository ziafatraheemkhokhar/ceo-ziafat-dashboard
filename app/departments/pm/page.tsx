"use client"

import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import {
  BarChart3,
  Calendar,
  Clock,
  Target,
  Users,
  CheckSquare,
  AlertCircle,
  TrendingUp,
  Briefcase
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap
} from "recharts"

const projectStatusData = [
  { status: "On Track", count: 28, color: "#10b981" },
  { status: "At Risk", count: 8, color: "#f59e0b" },
  { status: "Delayed", count: 4, color: "#ef4444" },
  { status: "Completed", count: 15, color: "#3b82f6" }
]

const teamPerformance = [
  { team: "Alpha", velocity: 85, quality: 90, delivery: 88 },
  { team: "Beta", velocity: 78, quality: 85, delivery: 82 },
  { team: "Gamma", velocity: 92, quality: 88, delivery: 90 },
  { team: "Delta", velocity: 80, quality: 92, delivery: 85 },
  { team: "Epsilon", velocity: 88, quality: 86, delivery: 87 }
]

const sprintData = [
  { sprint: "Sprint 18", planned: 45, completed: 42, carryover: 3 },
  { sprint: "Sprint 19", planned: 50, completed: 48, carryover: 2 },
  { sprint: "Sprint 20", planned: 48, completed: 45, carryover: 3 },
  { sprint: "Sprint 21", planned: 52, completed: 51, carryover: 1 },
  { sprint: "Sprint 22", planned: 55, completed: 52, carryover: 3 },
  { sprint: "Current", planned: 60, completed: 35, carryover: 0 }
]

const resourceAllocation = [
  { name: "Development", size: 2800, color: "#3b82f6" },
  { name: "Design", size: 1200, color: "#8b5cf6" },
  { name: "QA", size: 1500, color: "#10b981" },
  { name: "DevOps", size: 800, color: "#f59e0b" },
  { name: "Management", size: 600, color: "#ef4444" },
  { name: "Support", size: 400, color: "#6b7280" }
]

const milestoneData = [
  { milestone: "Q1 Release", progress: 100, status: "completed" },
  { milestone: "MVP Launch", progress: 100, status: "completed" },
  { milestone: "Beta Testing", progress: 85, status: "in-progress" },
  { milestone: "Q2 Release", progress: 60, status: "in-progress" },
  { milestone: "Final Launch", progress: 35, status: "planned" }
]

const riskMatrix = [
  { risk: "Budget", impact: 85, probability: 30 },
  { risk: "Timeline", impact: 70, probability: 45 },
  { risk: "Resources", impact: 60, probability: 60 },
  { risk: "Scope", impact: 75, probability: 35 },
  { risk: "Quality", impact: 90, probability: 20 },
  { risk: "Technical", impact: 80, probability: 40 }
]

export default function PMPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold gradient-info bg-clip-text text-transparent">
          Project Management
        </h1>
        <p className="text-muted-foreground mt-2">
          Project tracking, team performance, and delivery metrics
        </p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Projects"
          value="40"
          change={8}
          changeLabel="vs last month"
          icon={<Briefcase className="h-5 w-5" />}
          gradient="primary"
        />
        <StatCard
          title="On-Time Delivery"
          value="87%"
          change={5}
          changeLabel="improvement"
          icon={<Clock className="h-5 w-5" />}
          gradient="success"
        />
        <StatCard
          title="Sprint Velocity"
          value="52"
          change={12}
          changeLabel="story points"
          icon={<TrendingUp className="h-5 w-5" />}
          gradient="warning"
        />
        <StatCard
          title="Team Utilization"
          value="78%"
          change={-3}
          changeLabel="vs last sprint"
          icon={<Users className="h-5 w-5" />}
          gradient="info"
        />
      </div>

      {/* Project Status & Sprint Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Project Status Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="count"
                >
                  {projectStatusData.map((entry, index) => (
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
            <div className="mt-4 grid grid-cols-2 gap-4">
              {projectStatusData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm">{item.status}: {item.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Sprint Progress History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sprintData}>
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
                <Bar dataKey="planned" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="carryover" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Team Performance */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Team Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={teamPerformance}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="team" stroke="#9ca3af" />
              <PolarRadiusAxis stroke="#9ca3af" />
              <Radar name="Velocity" dataKey="velocity" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              <Radar name="Quality" dataKey="quality" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              <Radar name="Delivery" dataKey="delivery" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "rgba(17, 24, 39, 0.8)", 
                  border: "1px solid #374151",
                  borderRadius: "8px"
                }} 
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Resource Allocation & Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Resource Allocation (Hours)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <Treemap
                data={resourceAllocation}
                dataKey="size"
                aspectRatio={4/3}
                stroke="#fff"
                fill="#8884d8"
                content={({ root, depth, x, y, width, height, index, colors, name, size }) => {
                  const item = resourceAllocation[index];
                  return (
                    <g>
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        style={{
                          fill: item?.color || '#8884d8',
                          stroke: '#fff',
                          strokeWidth: 2,
                          strokeOpacity: 1,
                        }}
                      />
                      {width > 50 && height > 30 && (
                        <>
                          <text
                            x={x + width / 2}
                            y={y + height / 2 - 7}
                            textAnchor="middle"
                            fill="#fff"
                            fontSize={12}
                            fontWeight="600"
                          >
                            {name}
                          </text>
                          <text
                            x={x + width / 2}
                            y={y + height / 2 + 7}
                            textAnchor="middle"
                            fill="#fff"
                            fontSize={10}
                          >
                            {size}h
                          </text>
                        </>
                      )}
                    </g>
                  );
                }}
              />
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Milestone Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {milestoneData.map((milestone, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{milestone.milestone}</span>
                    <span className="text-sm text-muted-foreground">{milestone.progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${milestone.progress}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full rounded-full ${
                        milestone.status === 'completed' ? 'bg-green-500' :
                        milestone.status === 'in-progress' ? 'bg-blue-500' :
                        'bg-gray-400'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Risk Assessment */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Risk Assessment Matrix
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={riskMatrix} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis type="number" domain={[0, 100]} stroke="#9ca3af" />
              <YAxis dataKey="risk" type="category" stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "rgba(17, 24, 39, 0.8)", 
                  border: "1px solid #374151",
                  borderRadius: "8px"
                }} 
              />
              <Bar dataKey="impact" fill="#ef4444" radius={[0, 8, 8, 0]} />
              <Bar dataKey="probability" fill="#f59e0b" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed Tasks</p>
                <p className="text-2xl font-bold">234</p>
              </div>
              <CheckSquare className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Tasks</p>
                <p className="text-2xl font-bold">89</p>
              </div>
              <Clock className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Blocked Items</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Lead Time</p>
                <p className="text-2xl font-bold">4.2 days</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}