"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Settings,
  Palette,
  Bell,
  Database,
  Shield,
  Globe,
  Clock,
  Download,
  Upload,
  Save,
  RefreshCw
} from "lucide-react"
import * as Switch from "@radix-ui/react-switch"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    realTimeUpdates: true,
    autoRefresh: true,
    dataExport: false,
    advancedMetrics: true,
    emailReports: false,
    apiAccess: false
  })

  const handleToggle = (setting: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [setting]: !prev[setting] }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure your dashboard preferences and system settings
        </p>
      </motion.div>

      {/* Appearance Settings */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Appearance
          </CardTitle>
          <CardDescription>
            Customize the look and feel of your dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Dark Mode</p>
              <p className="text-sm text-muted-foreground">Use dark theme for better visibility in low light</p>
            </div>
            <Switch.Root
              checked={settings.darkMode}
              onCheckedChange={() => handleToggle('darkMode')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="space-y-2">
            <p className="font-medium">Accent Color</p>
            <div className="flex gap-2">
              {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'].map((color) => (
                <button
                  key={color}
                  className="w-10 h-10 rounded-lg border-2 border-transparent hover:border-foreground/20"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-medium">Dashboard Density</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-muted rounded-lg hover:bg-muted/80">Comfortable</button>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">Compact</button>
              <button className="px-4 py-2 bg-muted rounded-lg hover:bg-muted/80">Spacious</button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data & Updates */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Data & Updates
          </CardTitle>
          <CardDescription>
            Configure data refresh and real-time update settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Real-time Updates</p>
              <p className="text-sm text-muted-foreground">Receive live data updates via WebSocket</p>
            </div>
            <Switch.Root
              checked={settings.realTimeUpdates}
              onCheckedChange={() => handleToggle('realTimeUpdates')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Auto Refresh</p>
              <p className="text-sm text-muted-foreground">Automatically refresh dashboard every 5 minutes</p>
            </div>
            <Switch.Root
              checked={settings.autoRefresh}
              onCheckedChange={() => handleToggle('autoRefresh')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Advanced Metrics</p>
              <p className="text-sm text-muted-foreground">Show additional performance and analytics metrics</p>
            </div>
            <Switch.Root
              checked={settings.advancedMetrics}
              onCheckedChange={() => handleToggle('advancedMetrics')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="space-y-2">
            <p className="font-medium">Data Retention</p>
            <select className="w-full px-4 py-2 bg-muted rounded-lg outline-none focus:ring-2 focus:ring-primary">
              <option>30 days</option>
              <option>60 days</option>
              <option>90 days</option>
              <option>1 year</option>
              <option>Unlimited</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
          <CardDescription>
            Manage alert and notification preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-muted-foreground">Receive browser push notifications for important alerts</p>
            </div>
            <Switch.Root
              checked={settings.notifications}
              onCheckedChange={() => handleToggle('notifications')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Reports</p>
              <p className="text-sm text-muted-foreground">Receive weekly summary reports via email</p>
            </div>
            <Switch.Root
              checked={settings.emailReports}
              onCheckedChange={() => handleToggle('emailReports')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="space-y-2">
            <p className="font-medium">Alert Threshold</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-muted rounded-lg hover:bg-muted/80">Low</button>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">Medium</button>
              <button className="px-4 py-2 bg-muted rounded-lg hover:bg-muted/80">High</button>
              <button className="px-4 py-2 bg-muted rounded-lg hover:bg-muted/80">Critical Only</button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export & Integration */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Export & Integration
          </CardTitle>
          <CardDescription>
            Data export and third-party integration settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Enable Data Export</p>
              <p className="text-sm text-muted-foreground">Allow exporting dashboard data to CSV/Excel</p>
            </div>
            <Switch.Root
              checked={settings.dataExport}
              onCheckedChange={() => handleToggle('dataExport')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">API Access</p>
              <p className="text-sm text-muted-foreground">Enable API access for external integrations</p>
            </div>
            <Switch.Root
              checked={settings.apiAccess}
              onCheckedChange={() => handleToggle('apiAccess')}
              className="w-11 h-6 bg-muted rounded-full relative data-[state=checked]:bg-primary outline-none cursor-pointer"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 bg-muted rounded-lg flex items-center justify-center gap-2 hover:bg-muted/80">
              <Download className="h-4 w-4" />
              Export Settings
            </button>
            <button className="flex-1 px-4 py-2 bg-muted rounded-lg flex items-center justify-center gap-2 hover:bg-muted/80">
              <Upload className="h-4 w-4" />
              Import Settings
            </button>
          </div>
        </CardContent>
      </Card>

      {/* System Information */}
      <Card glass>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            System Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Version</p>
              <p className="font-medium">v2.4.1</p>
            </div>
            <div>
              <p className="text-muted-foreground">Environment</p>
              <p className="font-medium">Production</p>
            </div>
            <div>
              <p className="text-muted-foreground">API Endpoint</p>
              <p className="font-medium">api.dashboard.com</p>
            </div>
            <div>
              <p className="text-muted-foreground">Last Updated</p>
              <p className="font-medium">2024-01-15</p>
            </div>
            <div>
              <p className="text-muted-foreground">Time Zone</p>
              <p className="font-medium">UTC-5 (EST)</p>
            </div>
            <div>
              <p className="text-muted-foreground">Language</p>
              <p className="font-medium">English (US)</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg flex items-center gap-2 hover:opacity-90">
          <Save className="h-4 w-4" />
          Save Changes
        </button>
        <button className="px-6 py-3 bg-muted rounded-lg flex items-center gap-2 hover:bg-muted/80">
          <RefreshCw className="h-4 w-4" />
          Reset to Defaults
        </button>
      </div>
    </div>
  )
}