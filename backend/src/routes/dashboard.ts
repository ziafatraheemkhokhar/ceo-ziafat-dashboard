import { Router } from 'express';

export const dashboardRouter = Router();

// Get executive overview data
dashboardRouter.get('/executive-overview', (_req, res) => {
  res.json({
    financialHealth: {
      revenue: 8750000,
      revenueGrowth: 0.23,
      profit: 2150000,
      profitMargin: 0.245,
      cashFlow: 3200000,
      budget: {
        allocated: 6500000,
        spent: 4800000
      }
    },
    organizationalHealth: {
      totalEmployees: 156,
      departmentBreakdown: {
        development: 65,
        qa: 25,
        devops: 15,
        projectManagement: 20,
        hr: 10,
        marketing: 21
      },
      satisfaction: 0.82,
      productivity: 0.78,
      retention: 0.91
    },
    projectMetrics: {
      activeProjects: 42,
      completedThisMonth: 8,
      onTrack: 35,
      atRisk: 5,
      delayed: 2,
      averageCompletion: 0.67
    },
    clientMetrics: {
      totalClients: 89,
      newClientsThisMonth: 12,
      satisfaction: 0.88,
      retention: 0.94,
      nps: 72
    },
    growthMetrics: {
      mrr: 728000,
      mrrGrowth: 0.18,
      arr: 8736000,
      clientAcquisitionCost: 5200,
      lifetimeValue: 125000
    }
  });
});

// Get real-time alerts
dashboardRouter.get('/alerts', (_req, res) => {
  res.json({
    alerts: [
      {
        id: '1',
        type: 'warning',
        title: 'Budget Threshold Reached',
        message: 'Project Alpha has reached 85% of allocated budget',
        timestamp: new Date().toISOString(),
        department: 'Development'
      },
      {
        id: '2',
        type: 'success',
        title: 'Milestone Achieved',
        message: 'Project Beta completed ahead of schedule',
        timestamp: new Date().toISOString(),
        department: 'Project Management'
      },
      {
        id: '3',
        type: 'info',
        title: 'New Client Onboarded',
        message: 'TechCorp has been successfully onboarded',
        timestamp: new Date().toISOString(),
        department: 'Sales'
      }
    ]
  });
});