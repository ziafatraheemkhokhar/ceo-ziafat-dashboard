"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import {
  Server,
  Cloud,
  Activity,
  AlertTriangle,
  Cpu,
  HardDrive,
  Network,
  Shield,
  DollarSign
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
  Area,
  RadialBarChart,
  RadialBar
} from "recharts"

const serverHealthData = [
  { name: "Web Servers", health: 98, total: 12, healthy: 12 },
  { name: "API Servers", health: 95, total: 8, healthy: 7 },
  { name: "Database", health: 99, total: 4, healthy: 4 },
  { name: "Cache", health: 100, total: 6, healthy: 6 },
  { name: "Load Balancers", health: 97, total: 3, healthy: 3 }
]

const resourceUsageData = [
  { resource: "CPU", usage: 68, threshold: 80 },
  { resource: "Memory", usage: 72, threshold: 85 },
  { resource: "Disk", usage: 45, threshold: 90 },
  { resource: "Network", usage: 52, threshold: 75 }
]

const deploymentData = [
  { day: "Mon", deployments: 8, success: 8, failed: 0 },
  { day: "Tue", deployments: 12, success: 11, failed: 1 },
  { day: "Wed", deployments: 10, success: 10, failed: 0 },
  { day: "Thu", deployments: 15, success: 14, failed: 1 },
  { day: "Fri", deployments: 9, success: 9, failed: 0 },
  { day: "Sat", deployments: 3, success: 3, failed: 0 },
  { day: "Sun", deployments: 2, success: 2, failed: 0 }
]

const costBreakdown = [
  { service: "Compute", cost: 15000, color: "#3b82f6" },
  { service: "Storage", cost: 8000, color: "#10b981" },
  { service: "Network", cost: 5000, color: "#f59e0b" },
  { service: "Database", cost: 12000, color: "#8b5cf6" },
  { service: "Other", cost: 5000, color: "#6b7280" }
]

const performanceMetrics = [
  { time: "00:00", responseTime: 120, throughput: 15000 },
  { time: "04:00", responseTime: 110, throughput: 12000 },
  { time: "08:00", responseTime: 140, throughput: 18000 },
  { time: "12:00", responseTime: 160, throughput: 22000 },
  { time: "16:00", responseTime: 150, throughput: 20000 },
  { time: "20:00", responseTime: 130, throughput: 16000 }
]

export default function DevOpsPage() {
  const [devopsData, setDevOpsData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5001/api/departments/devops')
      .then(res => res.json())
      .then(data => {
        setDevOpsData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching DevOps data:', err)
        setLoading(false)
      })
  }, [])

  const uptimePercentage = (devopsData?.performance?.uptime || 0.9995) * 100

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold gradient-success bg-clip-text text-transparent">
          DevOps Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">
          Infrastructure monitoring and deployment metrics
        </p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="System Uptime"
          value={`${uptimePercentage.toFixed(3)}%`}
          icon={<Activity className="h-5 w-5" />}
          gradient="success"
        />
        <StatCard
          title="Active Servers"
          value={devopsData?.infrastructure?.servers || 45}
          change={5}
          changeLabel="added"
          icon={<Server className="h-5 w-5" />}
          gradient="primary"
        />
        <StatCard
          title="Monthly Cost"
          value={`$${(devopsData?.costs?.monthly || 45000).toLocaleString()}`}
          change={devopsData?.costs?.trend * 100 || -5}
          changeLabel="vs last month"
          icon={<DollarSign className="h-5 w-5" />}
          gradient="warning"
        />
        <StatCard
          title="Deployment Success"
          value={`${Math.round((devopsData?.deployments?.successful / devopsData?.deployments?.total * 100) || 96)}%`}
          change={2}
          changeLabel="improvement"
          icon={<Shield className="h-5 w-5" />}
          gradient="info"
        />
      </div>

      {/* Server Health & Resource Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              Server Health Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={serverHealthData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis type="number" domain={[0, 100]} stroke="#9ca3af" />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="health" fill="#10b981" radius={[0, 8, 8, 0]}>
                  {serverHealthData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.health >= 95 ? "#10b981" : entry.health >= 90 ? "#f59e0b" : "#ef4444"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-5 w-5" />
              Resource Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadialBarChart 
                cx="50%" 
                cy="50%" 
                innerRadius="10%" 
                outerRadius="80%" 
                data={resourceUsageData}
              >
                <RadialBar
                  dataKey="usage"
                  cornerRadius={10}
                  fill="#8b5cf6"
                  label={{ position: 'insideStart', fill: '#fff' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {resourceUsageData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{item.resource}:</span>
                  <span className={item.usage > item.threshold ? "text-red-500 font-medium" : ""}>
                    {item.usage}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deployment History */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5" />
            Weekly Deployment Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={deploymentData}>
              <defs>
                <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorFailed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="day" stroke="#9ca3af" />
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
                dataKey="success"
                stackId="1"
                stroke="#10b981"
                fill="url(#colorSuccess)"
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

      {/* Cost Breakdown & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Infrastructure Cost Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={costBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ service, cost }) => `${service}: $${(cost/1000).toFixed(0)}k`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="cost"
                >
                  {costBreakdown.map((entry, index) => (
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
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              System Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={performanceMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="time" stroke="#9ca3af" />
                <YAxis yAxisId="left" stroke="#9ca3af" />
                <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="responseTime" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                  name="Response Time (ms)"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="throughput" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: "#10b981", r: 4 }}
                  name="Throughput (req/s)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Infrastructure Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Containers</p>
                <p className="text-2xl font-bold">{devopsData?.infrastructure?.containers || 180}</p>
              </div>
              <Cloud className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Databases</p>
                <p className="text-2xl font-bold">{devopsData?.infrastructure?.databases || 12}</p>
              </div>
              <HardDrive className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Services</p>
                <p className="text-2xl font-bold">{devopsData?.infrastructure?.services || 38}</p>
              </div>
              <Network className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Error Rate</p>
                <p className="text-2xl font-bold">{((devopsData?.performance?.errorRate || 0.001) * 100).toFixed(2)}%</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}