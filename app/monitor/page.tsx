"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import io from "socket.io-client"
import {
  Activity,
  Wifi,
  Server,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  Zap
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts"

interface MetricUpdate {
  timestamp: Date
  revenue: number
  activeProjects: number
  teamProductivity: number
  clientSatisfaction: number
}

interface SystemMetric {
  time: string
  cpu: number
  memory: number
  network: number
  requests: number
}

export default function MonitorPage() {
  const [connected, setConnected] = useState(false)
  const [metrics, setMetrics] = useState<MetricUpdate | null>(null)
  const [systemMetrics, setSystemMetrics] = useState<SystemMetric[]>([])
  const [alerts, setAlerts] = useState<any[]>([])

  useEffect(() => {
    // Connect to Socket.io server
    const socket = io('http://localhost:5001')

    socket.on('connect', () => {
      setConnected(true)
      console.log('Connected to real-time server')
    })

    socket.on('disconnect', () => {
      setConnected(false)
      console.log('Disconnected from real-time server')
    })

    socket.on('metrics-update', (data: MetricUpdate) => {
      setMetrics(data)
    })

    // Simulate system metrics
    const interval = setInterval(() => {
      setSystemMetrics(prev => {
        const newMetric: SystemMetric = {
          time: new Date().toLocaleTimeString(),
          cpu: Math.random() * 30 + 50,
          memory: Math.random() * 20 + 60,
          network: Math.random() * 40 + 30,
          requests: Math.floor(Math.random() * 500 + 1000)
        }
        const updated = [...prev, newMetric]
        return updated.slice(-20) // Keep last 20 data points
      })
    }, 2000)

    // Simulate alerts
    const alertInterval = setInterval(() => {
      const alertTypes = [
        { type: 'success', icon: CheckCircle, title: 'Deployment Successful', message: 'Production deployment completed' },
        { type: 'warning', icon: AlertTriangle, title: 'High CPU Usage', message: 'Server CPU usage above 80%' },
        { type: 'info', icon: Activity, title: 'New User Registration', message: 'A new enterprise client signed up' },
        { type: 'error', icon: AlertTriangle, title: 'API Error Rate', message: 'Error rate exceeded threshold' }
      ]
      
      const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)]
      setAlerts(prev => [{
        ...randomAlert,
        id: Date.now(),
        timestamp: new Date()
      }, ...prev].slice(0, 5))
    }, 10000)

    return () => {
      socket.disconnect()
      clearInterval(interval)
      clearInterval(alertInterval)
    }
  }, [])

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
            <h1 className="text-4xl font-bold gradient-warning bg-clip-text text-transparent">
              Real-time Monitor
            </h1>
            <p className="text-muted-foreground mt-2">
              Live system metrics and performance monitoring
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
            <span className="text-sm text-muted-foreground">
              {connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Card glass>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Live Revenue</p>
                  <p className="text-2xl font-bold">
                    ${metrics?.revenue ? (metrics.revenue / 1000000).toFixed(2) : '0'}M
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          <Card glass>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                  <p className="text-2xl font-bold">{metrics?.activeProjects || 0}</p>
                </div>
                <Activity className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          <Card glass>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Team Productivity</p>
                  <p className="text-2xl font-bold">
                    {metrics?.teamProductivity ? (metrics.teamProductivity * 100).toFixed(1) : 0}%
                  </p>
                </div>
                <Users className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        >
          <Card glass>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Client Satisfaction</p>
                  <p className="text-2xl font-bold">
                    {metrics?.clientSatisfaction ? (metrics.clientSatisfaction * 100).toFixed(1) : 0}%
                  </p>
                </div>
                <Zap className="h-8 w-8 text-amber-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* System Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              CPU & Memory Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={systemMetrics}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMemory" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="time" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Area
                  type="monotone"
                  dataKey="cpu"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorCpu)"
                  strokeWidth={2}
                  name="CPU %"
                />
                <Area
                  type="monotone"
                  dataKey="memory"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorMemory)"
                  strokeWidth={2}
                  name="Memory %"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-5 w-5" />
              Network & Request Traffic
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={systemMetrics}>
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
                  dataKey="network"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                  name="Network (MB/s)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="requests"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={false}
                  name="Requests/sec"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Live Alerts Feed */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Live System Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No recent alerts</p>
            ) : (
              alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${
                    alert.type === 'success' ? 'bg-green-500/10 border-green-500/20' :
                    alert.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20' :
                    alert.type === 'error' ? 'bg-red-500/10 border-red-500/20' :
                    'bg-blue-500/10 border-blue-500/20'
                  }`}
                >
                  <alert.icon className={`h-5 w-5 mt-0.5 ${
                    alert.type === 'success' ? 'text-green-500' :
                    alert.type === 'warning' ? 'text-amber-500' :
                    alert.type === 'error' ? 'text-red-500' :
                    'text-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="font-medium">{alert.title}</p>
                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* System Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">API Status</p>
                <p className="text-lg font-medium text-green-500">Operational</p>
              </div>
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Database</p>
                <p className="text-lg font-medium text-green-500">Healthy</p>
              </div>
              <Server className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">CDN</p>
                <p className="text-lg font-medium text-green-500">Active</p>
              </div>
              <Wifi className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}