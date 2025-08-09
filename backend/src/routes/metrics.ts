import { Router } from 'express';

export const metricsRouter = Router();

// Get financial metrics over time
metricsRouter.get('/financial-timeline', (_req, res) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const data = months.map((month) => ({
    month,
    revenue: 600000 + Math.random() * 400000,
    profit: 150000 + Math.random() * 100000,
    expenses: 400000 + Math.random() * 200000
  }));
  res.json(data);
});

// Get team productivity metrics
metricsRouter.get('/productivity', (_req, res) => {
  res.json({
    weekly: [
      { day: 'Mon', productivity: 0.75 },
      { day: 'Tue', productivity: 0.82 },
      { day: 'Wed', productivity: 0.88 },
      { day: 'Thu', productivity: 0.85 },
      { day: 'Fri', productivity: 0.72 }
    ],
    byDepartment: {
      development: 0.85,
      qa: 0.78,
      devops: 0.92,
      projectManagement: 0.80,
      hr: 0.75,
      marketing: 0.82
    }
  });
});

// Get client satisfaction metrics
metricsRouter.get('/client-satisfaction', (_req, res) => {
  res.json({
    overall: 0.88,
    byCategory: {
      productQuality: 0.92,
      communication: 0.85,
      delivery: 0.82,
      support: 0.90,
      value: 0.87
    },
    trend: [
      { month: 'Jan', score: 0.85 },
      { month: 'Feb', score: 0.86 },
      { month: 'Mar', score: 0.84 },
      { month: 'Apr', score: 0.87 },
      { month: 'May', score: 0.88 },
      { month: 'Jun', score: 0.88 }
    ]
  });
});