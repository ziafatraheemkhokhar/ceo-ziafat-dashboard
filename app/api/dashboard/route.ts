import { NextResponse } from 'next/server'

export async function GET() {
  const dashboardData = {
    revenue: {
      current: 920000,
      previous: 820000,
      growth: 12.2
    },
    projects: {
      active: 42,
      completed: 128,
      pipeline: 15
    },
    team: {
      total: 156,
      departments: {
        development: 65,
        qa: 25,
        devops: 15,
        pm: 20,
        hr: 10,
        marketing: 21
      }
    },
    performance: {
      satisfaction: 88,
      velocity: 85,
      quality: 87,
      deployment: 92
    },
    alerts: [
      {
        id: 1,
        type: 'warning',
        title: 'Budget Threshold Reached',
        message: 'Project Alpha has reached 85% of allocated budget',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        type: 'success',
        title: 'Milestone Achieved',
        message: 'Project Beta completed ahead of schedule',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        type: 'info',
        title: 'New Client Onboarded',
        message: 'TechCorp has been successfully onboarded',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      }
    ]
  }

  return NextResponse.json(dashboardData)
}