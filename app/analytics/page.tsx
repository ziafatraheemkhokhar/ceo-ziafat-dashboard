"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  TrendingUp,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  DollarSign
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
  ComposedChart,
  Area,
  Scatter,
  ScatterChart,
  ZAxis
} from "recharts"

const yearlyRevenue = [
  { quarter: "Q1 2023", revenue: 2100000, profit: 520000, expenses: 1580000 },
  { quarter: "Q2 2023", revenue: 2450000, profit: 650000, expenses: 1800000 },
  { quarter: "Q3 2023", revenue: 2800000, profit: 780000, expenses: 2020000 },
  { quarter: "Q4 2023", revenue: 3200000, profit: 920000, expenses: 2280000 },
  { quarter: "Q1 2024", revenue: 3500000, profit: 1050000, expenses: 2450000 },
  { quarter: "Q2 2024", revenue: 3800000, profit: 1200000, expenses: 2600000 }
]

const departmentPerformance = [
  { department: "Development", efficiency: 85, budget: 450000, actual: 420000 },
  { department: "Marketing", efficiency: 78, budget: 280000, actual: 310000 },
  { department: "Sales", efficiency: 92, budget: 320000, actual: 295000 },
  { department: "Support", efficiency: 88, budget: 150000, actual: 135000 },
  { department: "HR", efficiency: 82, budget: 120000, actual: 115000 },
  { department: "Operations", efficiency: 90, budget: 200000, actual: 180000 }
]

const projectROI = [
  { project: "E-Commerce", investment: 250000, return: 450000, roi: 80, duration: 6 },
  { project: "Mobile App", investment: 180000, return: 320000, roi: 78, duration: 4 },
  { project: "Analytics", investment: 120000, return: 280000, roi: 133, duration: 3 },
  { project: "CRM System", investment: 300000, return: 520000, roi: 73, duration: 8 },
  { project: "Marketing Tool", investment: 95000, return: 180000, roi: 89, duration: 2 }
]

const customerSegments = [
  { segment: "Enterprise", value: 4500000, count: 12, color: "#3b82f6" },
  { segment: "Mid-Market", value: 2800000, count: 45, color: "#10b981" },
  { segment: "Small Business", value: 1200000, count: 180, color: "#f59e0b" },
  { segment: "Startup", value: 500000, count: 85, color: "#8b5cf6" }
]

const growthMetrics = [
  { metric: "Revenue Growth", current: 24, target: 30, status: "on-track" },
  { metric: "Customer Acquisition", current: 18, target: 25, status: "below" },
  { metric: "Market Share", current: 12, target: 15, status: "below" },
  { metric: "Employee Growth", current: 35, target: 30, status: "above" },
  { metric: "Product Adoption", current: 42, target: 40, status: "above" }
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6months")

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
              Analytics & Insights
            </h1>
            <p className="text-muted-foreground mt-2">
              Comprehensive business intelligence and data analysis
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-muted rounded-lg flex items-center gap-2 hover:bg-muted/80">
              <Calendar className="h-4 w-4" />
              Last 6 Months
            </button>
            <button className="px-4 py-2 bg-muted rounded-lg flex items-center gap-2 hover:bg-muted/80">
              <Filter className="h-4 w-4" />
              Filters
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg flex items-center gap-2 hover:opacity-90">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>
      </motion.div>

      {/* Financial Overview */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Financial Performance Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={yearlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="quarter" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "rgba(17, 24, 39, 0.8)", 
                  border: "1px solid #374151",
                  borderRadius: "8px"
                }} 
              />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
              <Bar dataKey="profit" fill="#10b981" name="Profit" />
              <Line type="monotone" dataKey="expenses" stroke="#f59e0b" strokeWidth={2} name="Expenses" />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Department Performance & Project ROI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Department Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentPerformance} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis type="number" domain={[0, 100]} stroke="#9ca3af" />
                <YAxis dataKey="department" type="category" stroke="#9ca3af" width={80} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="efficiency" fill="#8b5cf6" radius={[0, 8, 8, 0]}>
                  {departmentPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={
                      entry.efficiency >= 90 ? "#10b981" :
                      entry.efficiency >= 80 ? "#3b82f6" :
                      entry.efficiency >= 70 ? "#f59e0b" :
                      "#ef4444"
                    } />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Project ROI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="investment" name="Investment" stroke="#9ca3af" />
                <YAxis dataKey="return" name="Return" stroke="#9ca3af" />
                <ZAxis dataKey="roi" range={[50, 400]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Scatter name="Projects" data={projectROI} fill="#3b82f6">
                  {projectROI.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={
                      entry.roi >= 100 ? "#10b981" :
                      entry.roi >= 75 ? "#3b82f6" :
                      "#f59e0b"
                    } />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Customer Segments & Growth Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5" />
              Customer Segments Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={customerSegments}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(data: any) => `${data.segment}: $${((data.value || 0)/1000000).toFixed(1)}M`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {customerSegments.map((entry, index) => (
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
              Growth Metrics vs Targets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {growthMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{metric.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {metric.current}% / {metric.target}%
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        metric.status === 'above' ? 'bg-green-500/20 text-green-500' :
                        metric.status === 'on-track' ? 'bg-blue-500/20 text-blue-500' :
                        'bg-amber-500/20 text-amber-500'
                      }`}>
                        {metric.status === 'above' ? '↑' : metric.status === 'on-track' ? '→' : '↓'}
                      </span>
                    </div>
                  </div>
                  <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                    <div className="absolute inset-0 bg-muted" />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(metric.current / metric.target) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`absolute h-full rounded-full ${
                        metric.status === 'above' ? 'bg-green-500' :
                        metric.status === 'on-track' ? 'bg-blue-500' :
                        'bg-amber-500'
                      }`}
                    />
                    <div 
                      className="absolute h-full w-0.5 bg-foreground/50"
                      style={{ left: `${metric.target}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Insights */}
      <Card glass>
        <CardHeader>
          <CardTitle>Key Insights & Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <h4 className="font-medium text-green-500 mb-2">Strong Performance</h4>
              <p className="text-sm text-muted-foreground">
                Revenue growth exceeds industry average by 12%. Maintain current customer acquisition strategies.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <h4 className="font-medium text-blue-500 mb-2">Efficiency Gains</h4>
              <p className="text-sm text-muted-foreground">
                Department efficiency improved 8% QoQ. Continue automation initiatives for further gains.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <h4 className="font-medium text-amber-500 mb-2">Focus Area</h4>
              <p className="text-sm text-muted-foreground">
                Marketing ROI below target. Consider reallocating budget to higher-performing channels.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <h4 className="font-medium text-purple-500 mb-2">Opportunity</h4>
              <p className="text-sm text-muted-foreground">
                Enterprise segment shows 45% YoY growth. Expand enterprise sales team to capture demand.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}