"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import {
  TestTube,
  Bug,
  CheckCircle,
  AlertTriangle,
  Activity,
  Target,
  TrendingUp,
  Shield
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

const testCoverageData = [
  { module: "Auth", coverage: 92 },
  { module: "Dashboard", coverage: 85 },
  { module: "API", coverage: 88 },
  { module: "Database", coverage: 78 },
  { module: "UI Components", coverage: 82 },
  { module: "Utils", coverage: 95 }
]

const bugSeverityData = [
  { severity: "Critical", count: 5, color: "#ef4444" },
  { severity: "High", count: 12, color: "#f59e0b" },
  { severity: "Medium", count: 28, color: "#3b82f6" },
  { severity: "Low", count: 45, color: "#10b981" }
]

const testTrendData = [
  { week: "W1", passed: 320, failed: 15, skipped: 5 },
  { week: "W2", passed: 335, failed: 12, skipped: 8 },
  { week: "W3", passed: 342, failed: 10, skipped: 3 },
  { week: "W4", passed: 355, failed: 8, skipped: 7 },
  { week: "W5", passed: 368, failed: 5, skipped: 2 },
  { week: "W6", passed: 375, failed: 6, skipped: 4 }
]

const automationProgress = [
  { month: "Jan", automated: 45, manual: 55 },
  { month: "Feb", automated: 52, manual: 48 },
  { month: "Mar", automated: 58, manual: 42 },
  { month: "Apr", automated: 65, manual: 35 },
  { month: "May", automated: 70, manual: 30 },
  { month: "Jun", automated: 73, manual: 27 }
]

export default function QAPage() {
  const [qaData, setQaData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5001/api/departments/qa')
      .then(res => res.json())
      .then(data => {
        setQaData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching QA data:', err)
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
        <h1 className="text-4xl font-bold gradient-warning bg-clip-text text-transparent">
          Quality Assurance
        </h1>
        <p className="text-muted-foreground mt-2">
          Testing metrics and quality indicators
        </p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tests"
          value={qaData?.testMetrics?.totalTests?.toLocaleString() || "8,500"}
          icon={<TestTube className="h-5 w-5" />}
          gradient="primary"
        />
        <StatCard
          title="Test Coverage"
          value={`${Math.round((qaData?.testMetrics?.coverage || 0.82) * 100)}%`}
          change={3.5}
          changeLabel="increase"
          icon={<Shield className="h-5 w-5" />}
          gradient="success"
        />
        <StatCard
          title="Pass Rate"
          value={`${Math.round((qaData?.quality?.passRate || 0.94) * 100)}%`}
          change={2.1}
          changeLabel="improvement"
          icon={<CheckCircle className="h-5 w-5" />}
          gradient="info"
        />
        <StatCard
          title="Active Bugs"
          value={qaData?.bugMetrics?.pending || 25}
          change={-15}
          changeLabel="reduction"
          icon={<Bug className="h-5 w-5" />}
          gradient="warning"
        />
      </div>

      {/* Test Coverage & Bug Severity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Module Test Coverage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={testCoverageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="module" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="coverage" fill="#10b981" radius={[8, 8, 0, 0]}>
                  {testCoverageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.coverage >= 85 ? "#10b981" : entry.coverage >= 70 ? "#f59e0b" : "#ef4444"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bug className="h-5 w-5" />
              Bug Distribution by Severity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={bugSeverityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ severity, count }) => `${severity}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {bugSeverityData.map((entry, index) => (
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
            <div className="mt-4 flex justify-center gap-4">
              {bugSeverityData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm">{item.severity}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Test Execution Trend */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Test Execution Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={testTrendData}>
              <defs>
                <linearGradient id="colorPassed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorFailed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="week" stroke="#9ca3af" />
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
                dataKey="passed"
                stackId="1"
                stroke="#10b981"
                fill="url(#colorPassed)"
              />
              <Area
                type="monotone"
                dataKey="failed"
                stackId="1"
                stroke="#ef4444"
                fill="url(#colorFailed)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Automation Progress */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Test Automation Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={automationProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "rgba(17, 24, 39, 0.8)", 
                  border: "1px solid #374151",
                  borderRadius: "8px"
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="automated" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: "#3b82f6", r: 4 }}
                name="Automated %"
              />
              <Line 
                type="monotone" 
                dataKey="manual" 
                stroke="#f59e0b" 
                strokeWidth={2}
                dot={{ fill: "#f59e0b", r: 4 }}
                name="Manual %"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Automated Tests</p>
                <p className="text-2xl font-bold">{qaData?.testMetrics?.automated?.toLocaleString() || "6,200"}</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Bugs Resolved</p>
                <p className="text-2xl font-bold">{qaData?.bugMetrics?.resolved || 220}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical Bugs</p>
                <p className="text-2xl font-bold">{qaData?.bugMetrics?.critical || 5}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Resolution</p>
                <p className="text-2xl font-bold">{qaData?.bugMetrics?.averageResolutionTime || 1.8} days</p>
              </div>
              <Target className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}