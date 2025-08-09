"use client"

import React from "react"
import { motion } from "framer-motion"
import { StatCard } from "@/components/ui/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DollarSign,
  Users,
  Briefcase,
  TrendingUp,
  Activity,
  Target,
  Award,
  AlertTriangle
} from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area
} from "recharts"
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils"

const revenueData = [
  { month: "Jan", revenue: 650000, profit: 180000 },
  { month: "Feb", revenue: 720000, profit: 210000 },
  { month: "Mar", revenue: 680000, profit: 195000 },
  { month: "Apr", revenue: 790000, profit: 240000 },
  { month: "May", revenue: 850000, profit: 275000 },
  { month: "Jun", revenue: 920000, profit: 310000 }
]

const departmentData = [
  { name: "Development", employees: 65, productivity: 85 },
  { name: "QA", employees: 25, productivity: 78 },
  { name: "DevOps", employees: 15, productivity: 92 },
  { name: "PM", employees: 20, productivity: 80 },
  { name: "HR", employees: 10, productivity: 75 },
  { name: "Marketing", employees: 21, productivity: 82 }
]

const projectHealthData = [
  { name: "On Track", value: 35, color: "#10b981" },
  { name: "At Risk", value: 5, color: "#f59e0b" },
  { name: "Delayed", value: 2, color: "#ef4444" }
]

const performanceData = [
  { metric: "Code Quality", value: 87 },
  { metric: "Test Coverage", value: 78 },
  { metric: "Deployment", value: 92 },
  { metric: "Client Satisfaction", value: 88 },
  { metric: "Team Velocity", value: 85 },
  { metric: "Innovation", value: 73 }
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-display-lg bg-gradient-to-r from-primary via-primary-light to-chart-3 bg-clip-text text-transparent">
              Executive Overview
            </h1>
            <p className="text-sm sm:text-base lg:text-body-lg text-foreground-secondary mt-2 max-w-2xl text-balance">
              Real-time insights and performance metrics for strategic decision making
            </p>
          </div>
          <motion.div 
            className="hidden sm:flex items-center gap-3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-right">
              <p className="text-xs lg:text-overline text-muted-foreground">Last Updated</p>
              <p className="text-xs lg:text-sm font-medium">Just now</p>
            </div>
            <div className="h-2 w-2 rounded-full bg-success animate-status-pulse" />
          </motion.div>
        </div>
      </motion.div>

      {/* Key Metrics Grid */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, staggerChildren: 0.1 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatCard
            title="Monthly Revenue"
            description="Total revenue this month"
            value={formatCurrency(920000)}
            change={12.5}
            changeLabel="vs last month"
            icon={<DollarSign />}
            gradient="success"
            trend="up"
            sensitive={true}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <StatCard
            title="Active Projects"
            description="Currently in progress"
            value="42"
            change={8.3}
            changeLabel="vs last month"
            icon={<Briefcase />}
            gradient="primary"
            trend="up"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <StatCard
            title="Team Members"
            description="Total workforce"
            value="156"
            change={5.2}
            changeLabel="growth rate"
            icon={<Users />}
            gradient="info"
            trend="up"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <StatCard
            title="Client Satisfaction"
            description="Average satisfaction score"
            value="88%"
            change={3.1}
            changeLabel="improvement"
            icon={<Award />}
            gradient="warning"
            trend="up"
          />
        </motion.div>
      </motion.div>

      {/* Charts Row 1 */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <Card variant="executive" hover>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Revenue & Profit Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-[250px] sm:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorProfit)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card variant="executive" hover>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Department Performance
            </CardTitle>
            <CardDescription>
              Productivity metrics across all departments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full h-[250px] sm:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="productivity" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts Row 2 */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
      >
        <Card variant="executive" hover>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-success" />
              Project Health
            </CardTitle>
            <CardDescription>
              Current status of all active projects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full h-[200px] sm:h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectHealthData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectHealthData.map((entry, index) => (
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
            </div>
          </CardContent>
        </Card>

        <Card variant="executive" hover className="md:col-span-2 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-chart-3" />
              Performance Metrics
            </CardTitle>
            <CardDescription>
              Multi-dimensional performance analysis across key indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full h-[200px] sm:h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={performanceData}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="metric" stroke="#9ca3af" />
                <PolarRadiusAxis stroke="#9ca3af" />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.6}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
              </RadarChart>
            </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Alerts Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <Card variant="executive" hover>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Recent Alerts
            </CardTitle>
            <CardDescription>
              Important notifications and system updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="group flex flex-col sm:flex-row items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-warning/5 border border-warning/20 hover:border-warning/40 transition-all duration-200"
              >
                <div className="p-2 rounded-lg bg-warning/10">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">Budget Threshold Reached</p>
                    <span className="status-indicator status-warning">High Priority</span>
                  </div>
                  <p className="text-body-sm text-muted-foreground">
                    Project Alpha has reached 85% of allocated budget
                  </p>
                  <p className="text-caption">2 hours ago</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="group flex flex-col sm:flex-row items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-success/5 border border-success/20 hover:border-success/40 transition-all duration-200"
              >
                <div className="p-2 rounded-lg bg-success/10">
                  <Award className="h-5 w-5 text-success" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">Milestone Achieved</p>
                    <span className="status-indicator status-success">Completed</span>
                  </div>
                  <p className="text-body-sm text-muted-foreground">
                    Project Beta completed ahead of schedule
                  </p>
                  <p className="text-caption">5 hours ago</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="group flex flex-col sm:flex-row items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-primary/5 border border-primary/20 hover:border-primary/40 transition-all duration-200"
              >
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">New Client Onboarded</p>
                    <span className="status-indicator status-info">New</span>
                  </div>
                  <p className="text-body-sm text-muted-foreground">
                    TechCorp has been successfully onboarded
                  </p>
                  <p className="text-caption">1 day ago</p>
                </div>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}