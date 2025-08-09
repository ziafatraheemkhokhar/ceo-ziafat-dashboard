import { Router } from 'express';

export const departmentsRouter = Router();

// Get HR department data
departmentsRouter.get('/hr', (_req, res) => {
  res.json({
    overview: {
      totalEmployees: 156,
      newHires: 12,
      openPositions: 8,
      averageTenure: 2.3,
      turnoverRate: 0.09
    },
    statistics: {
      byDepartment: {
        development: 65,
        qa: 25,
        devops: 15,
        projectManagement: 20,
        hr: 10,
        marketing: 21
      },
      byLevel: {
        junior: 45,
        mid: 58,
        senior: 38,
        lead: 15
      },
      skillMatrix: {
        javascript: 85,
        python: 42,
        react: 78,
        nodejs: 65,
        aws: 35,
        kubernetes: 28
      }
    },
    performance: {
      averageRating: 4.2,
      topPerformers: 28,
      improvementNeeded: 5
    }
  });
});

// Get Development department data
departmentsRouter.get('/development', (_req, res) => {
  res.json({
    codeMetrics: {
      linesOfCode: 485000,
      commits: 2450,
      pullRequests: 380,
      codeReviews: 920,
      avgReviewTime: 2.5
    },
    quality: {
      codeQualityScore: 0.87,
      testCoverage: 0.78,
      bugs: 42,
      technicalDebt: 156
    },
    productivity: {
      velocity: 85,
      sprintCompletion: 0.92,
      deployments: 48,
      leadTime: 3.2
    },
    techStack: {
      languages: ['TypeScript', 'Python', 'Go', 'Java'],
      frameworks: ['React', 'Next.js', 'Express', 'Django'],
      tools: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab']
    }
  });
});

// Get QA department data
departmentsRouter.get('/qa', (_req, res) => {
  res.json({
    testMetrics: {
      totalTests: 8500,
      automated: 6200,
      manual: 2300,
      coverage: 0.82
    },
    bugMetrics: {
      discovered: 245,
      resolved: 220,
      pending: 25,
      critical: 5,
      averageResolutionTime: 1.8
    },
    quality: {
      passRate: 0.94,
      automationRate: 0.73,
      regressionRate: 0.02
    }
  });
});

// Get DevOps department data
departmentsRouter.get('/devops', (_req, res) => {
  res.json({
    infrastructure: {
      servers: 45,
      containers: 180,
      databases: 12,
      services: 38
    },
    performance: {
      uptime: 0.9995,
      avgResponseTime: 120,
      throughput: 15000,
      errorRate: 0.001
    },
    costs: {
      monthly: 45000,
      trend: -0.05,
      optimization: 0.82
    },
    deployments: {
      total: 380,
      successful: 365,
      rollbacks: 15,
      frequency: 8.2
    }
  });
});

// Get Marketing department data
departmentsRouter.get('/marketing', (_req, res) => {
  res.json({
    leads: {
      total: 2450,
      qualified: 890,
      converted: 125,
      conversionRate: 0.14
    },
    campaigns: {
      active: 12,
      completed: 45,
      roi: 3.2,
      reach: 450000
    },
    channels: {
      organic: 0.35,
      paid: 0.25,
      social: 0.20,
      email: 0.15,
      referral: 0.05
    },
    performance: {
      cac: 5200,
      ltv: 125000,
      ratio: 24.04
    }
  });
});