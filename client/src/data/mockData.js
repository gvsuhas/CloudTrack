export const monthlyCosts = [
  { month: "Jul", cost: 650 },
  { month: "Aug", cost: 820 },
  { month: "Sep", cost: 740 },
  { month: "Oct", cost: 1050 },
  { month: "Nov", cost: 980 },
  { month: "Dec", cost: 1248.5 },
];

export const providerData = [
  {
    name: "AWS",
    value: 12,
    color: "#F59E0B",
  },
  {
    name: "Azure",
    value: 8,
    color: "#2563EB",
  },
  {
    name: "GCP",
    value: 4,
    color: "#10B981",
  },
];

export const recentResources = [
  {
    id: 1,
    name: "Production Server",
    provider: "AWS",
    type: "EC2 Instance",
    region: "us-east-1",
    status: "Running",
    monthlyCost: 145.5,
  },
  {
    id: 2,
    name: "Application Database",
    provider: "Azure",
    type: "SQL Database",
    region: "East US",
    status: "Running",
    monthlyCost: 210,
  },
  {
    id: 3,
    name: "Backup Storage",
    provider: "GCP",
    type: "Cloud Storage",
    region: "us-central1",
    status: "Running",
    monthlyCost: 85,
  },
  {
    id: 4,
    name: "Development Server",
    provider: "AWS",
    type: "EC2 Instance",
    region: "ap-south-1",
    status: "Stopped",
    monthlyCost: 42,
  },
  {
    id: 5,
    name: "API Gateway",
    provider: "Azure",
    type: "API Management",
    region: "Central India",
    status: "Running",
    monthlyCost: 125,
  },
];
