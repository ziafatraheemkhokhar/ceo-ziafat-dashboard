import { Router } from 'express';

export const projectsRouter = Router();

// Get all projects
projectsRouter.get('/', (_req, res) => {
  const projects = [
    {
      id: '1',
      name: 'E-Commerce Platform',
      client: 'RetailCorp',
      status: 'in-progress',
      health: 'good',
      progress: 0.72,
      budget: { allocated: 250000, spent: 180000 },
      team: ['John Doe', 'Jane Smith', 'Bob Johnson'],
      deadline: '2024-03-15',
      priority: 'high'
    },
    {
      id: '2',
      name: 'Mobile Banking App',
      client: 'FinanceBank',
      status: 'in-progress',
      health: 'at-risk',
      progress: 0.45,
      budget: { allocated: 380000, spent: 320000 },
      team: ['Alice Brown', 'Charlie Wilson', 'David Lee'],
      deadline: '2024-02-28',
      priority: 'critical'
    },
    {
      id: '3',
      name: 'Analytics Dashboard',
      client: 'DataCorp',
      status: 'in-progress',
      health: 'good',
      progress: 0.89,
      budget: { allocated: 120000, spent: 95000 },
      team: ['Emma Davis', 'Frank Miller', 'Grace Taylor'],
      deadline: '2024-01-31',
      priority: 'medium'
    }
  ];
  res.json(projects);
});

// Get project timeline
projectsRouter.get('/timeline', (_req, res) => {
  res.json({
    timeline: [
      {
        id: '1',
        project: 'E-Commerce Platform',
        milestones: [
          { name: 'Design Complete', date: '2023-12-01', status: 'completed' },
          { name: 'Backend Development', date: '2024-01-15', status: 'completed' },
          { name: 'Frontend Development', date: '2024-02-01', status: 'in-progress' },
          { name: 'Testing & QA', date: '2024-02-20', status: 'pending' },
          { name: 'Deployment', date: '2024-03-15', status: 'pending' }
        ]
      },
      {
        id: '2',
        project: 'Mobile Banking App',
        milestones: [
          { name: 'Requirements Gathering', date: '2023-11-15', status: 'completed' },
          { name: 'UI/UX Design', date: '2023-12-20', status: 'completed' },
          { name: 'Core Features', date: '2024-01-30', status: 'in-progress' },
          { name: 'Security Implementation', date: '2024-02-15', status: 'pending' },
          { name: 'Launch', date: '2024-02-28', status: 'pending' }
        ]
      }
    ]
  });
});