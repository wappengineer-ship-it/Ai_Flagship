export type ClientHealth = {
  id: string;
  name: string;
  industry: string;
  owner: string;
  healthScore: number;
  monthlyRevenue: number;
  risk: "Low" | "Medium" | "High";
};

export type Workflow = {
  id: string;
  name: string;
  status: "Healthy" | "Watch" | "Blocked";
  cycleTimeHours: number;
  automationRate: number;
};

export type Recommendation = {
  id: string;
  title: string;
  impact: string;
  confidence: number;
};

export type DashboardData = {
  metrics: {
    revenue: number;
    clientHealth: number;
    openRisks: number;
    automationCoverage: number;
  };
  clients: ClientHealth[];
  workflows: Workflow[];
  recommendations: Recommendation[];
};

const fallbackData: DashboardData = {
  metrics: {
    revenue: 184500,
    clientHealth: 86,
    openRisks: 7,
    automationCoverage: 64
  },
  clients: [
    {
      id: "c_1",
      name: "Northstar Logistics",
      industry: "Logistics",
      owner: "Riley",
      healthScore: 92,
      monthlyRevenue: 52000,
      risk: "Low"
    },
    {
      id: "c_2",
      name: "Aster Finance",
      industry: "Fintech",
      owner: "Mina",
      healthScore: 74,
      monthlyRevenue: 41000,
      risk: "Medium"
    },
    {
      id: "c_3",
      name: "PeakCare Clinics",
      industry: "Healthcare",
      owner: "Theo",
      healthScore: 61,
      monthlyRevenue: 28500,
      risk: "High"
    }
  ],
  workflows: [
    {
      id: "w_1",
      name: "Client onboarding",
      status: "Healthy",
      cycleTimeHours: 18,
      automationRate: 78
    },
    {
      id: "w_2",
      name: "Invoice follow-up",
      status: "Watch",
      cycleTimeHours: 42,
      automationRate: 55
    },
    {
      id: "w_3",
      name: "Risk escalation",
      status: "Blocked",
      cycleTimeHours: 73,
      automationRate: 31
    }
  ],
  recommendations: [
    {
      id: "r_1",
      title: "Prioritize PeakCare renewal review",
      impact: "Protects $28.5k monthly recurring revenue",
      confidence: 88
    },
    {
      id: "r_2",
      title: "Automate second invoice reminder",
      impact: "Could recover 12 hours per week",
      confidence: 82
    },
    {
      id: "r_3",
      title: "Route onboarding blockers to senior ops",
      impact: "Reduces average cycle time by 16%",
      confidence: 76
    }
  ]
};

export async function getDashboardData(): Promise<DashboardData> {
  try {
    const response = await fetch("/api/dashboard");

    if (!response.ok) {
      throw new Error("Dashboard request failed");
    }

    return (await response.json()) as DashboardData;
  } catch {
    return fallbackData;
  }
}
