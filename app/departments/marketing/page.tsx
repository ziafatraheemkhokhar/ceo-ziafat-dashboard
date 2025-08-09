"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/ui/stat-card"
import {
  Megaphone,
  TrendingUp,
  Users,
  Target,
  DollarSign,
  Globe,
  Mail,
  Share2,
  Eye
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
  FunnelChart,
  Funnel,
  LabelList
} from "recharts"

const leadFunnelData = [
  { name: "Visitors", value: 10000, fill: "#3b82f6" },
  { name: "Leads", value: 2450, fill: "#6366f1" },
  { name: "Qualified", value: 890, fill: "#8b5cf6" },
  { name: "Opportunities", value: 320, fill: "#a855f7" },
  { name: "Customers", value: 125, fill: "#c084fc" }
]

const channelData = [
  { channel: "Organic Search", leads: 850, conversion: 14.2, color: "#10b981" },
  { channel: "Paid Ads", leads: 620, conversion: 11.5, color: "#3b82f6" },
  { channel: "Social Media", leads: 480, conversion: 9.8, color: "#ec4899" },
  { channel: "Email", leads: 320, conversion: 18.5, color: "#f59e0b" },
  { channel: "Referral", leads: 180, conversion: 22.3, color: "#8b5cf6" }
]

const campaignPerformance = [
  { month: "Jan", impressions: 450000, clicks: 12000, conversions: 450 },
  { month: "Feb", impressions: 480000, clicks: 13500, conversions: 510 },
  { month: "Mar", impressions: 520000, clicks: 15200, conversions: 580 },
  { month: "Apr", impressions: 580000, clicks: 17500, conversions: 680 },
  { month: "May", impressions: 620000, clicks: 19800, conversions: 750 },
  { month: "Jun", impressions: 680000, clicks: 22000, conversions: 820 }
]

const contentEngagement = [
  { type: "Blog Posts", engagement: 8500, shares: 1200 },
  { type: "Videos", engagement: 12000, shares: 3500 },
  { type: "Infographics", engagement: 6800, shares: 2100 },
  { type: "Case Studies", engagement: 4200, shares: 890 },
  { type: "Webinars", engagement: 3500, shares: 650 }
]

const socialMetrics = [
  { platform: "LinkedIn", followers: 25000, engagement: 4.2, color: "#0077b5" },
  { platform: "Twitter", followers: 18000, engagement: 2.8, color: "#1da1f2" },
  { platform: "Facebook", followers: 32000, engagement: 3.5, color: "#1877f2" },
  { platform: "Instagram", followers: 28000, engagement: 5.1, color: "#e1306c" },
  { platform: "YouTube", followers: 15000, engagement: 6.8, color: "#ff0000" }
]

export default function MarketingPage() {
  const [marketingData, setMarketingData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5001/api/departments/marketing')
      .then(res => res.json())
      .then(data => {
        setMarketingData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching marketing data:', err)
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
        <h1 className="text-4xl font-bold gradient-error bg-clip-text text-transparent">
          Marketing Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">
          Campaign performance, lead generation, and growth metrics
        </p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Leads"
          value={marketingData?.leads?.total?.toLocaleString() || "2,450"}
          change={18}
          changeLabel="vs last month"
          icon={<Users className="h-5 w-5" />}
          gradient="primary"
        />
        <StatCard
          title="Conversion Rate"
          value={`${((marketingData?.leads?.conversionRate || 0.14) * 100).toFixed(1)}%`}
          change={2.3}
          changeLabel="improvement"
          icon={<Target className="h-5 w-5" />}
          gradient="success"
        />
        <StatCard
          title="Campaign ROI"
          value={`${marketingData?.campaigns?.roi || 3.2}x`}
          change={15}
          changeLabel="increase"
          icon={<TrendingUp className="h-5 w-5" />}
          gradient="warning"
        />
        <StatCard
          title="CAC"
          value={`$${marketingData?.performance?.cac?.toLocaleString() || "5,200"}`}
          change={-8}
          changeLabel="reduction"
          icon={<DollarSign className="h-5 w-5" />}
          gradient="info"
        />
      </div>

      {/* Lead Funnel & Channel Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Lead Generation Funnel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <FunnelChart>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Funnel
                  dataKey="value"
                  data={leadFunnelData}
                  isAnimationActive
                >
                  <LabelList position="center" fill="#fff" />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Channel Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={channelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="channel" stroke="#9ca3af" angle={-45} textAnchor="end" height={80} />
                <YAxis yAxisId="left" stroke="#9ca3af" />
                <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Bar yAxisId="left" dataKey="leads" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                  {channelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
                <Line yAxisId="right" type="monotone" dataKey="conversion" stroke="#f59e0b" strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Campaign Performance Trend */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="h-5 w-5" />
            Campaign Performance Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={campaignPerformance}>
              <defs>
                <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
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
                dataKey="impressions"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorImpressions)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="clicks"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#colorClicks)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Content Engagement & Social Media */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Content Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={contentEngagement}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="type" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(17, 24, 39, 0.8)", 
                    border: "1px solid #374151",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="engagement" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="shares" fill="#ec4899" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Social Media Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {socialMetrics.map((platform, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: platform.color }} />
                      <span className="text-sm font-medium">{platform.platform}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{platform.followers.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{platform.engagement}% engagement</p>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${platform.engagement * 10}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: platform.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Email Open Rate</p>
                <p className="text-2xl font-bold">24.5%</p>
              </div>
              <Mail className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Website Traffic</p>
                <p className="text-2xl font-bold">45.2K</p>
              </div>
              <Globe className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Campaigns</p>
                <p className="text-2xl font-bold">{marketingData?.campaigns?.active || 12}</p>
              </div>
              <Megaphone className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">LTV:CAC Ratio</p>
                <p className="text-2xl font-bold">{marketingData?.performance?.ratio?.toFixed(1) || "24.0"}</p>
              </div>
              <DollarSign className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}