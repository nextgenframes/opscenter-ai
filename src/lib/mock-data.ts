import {
  Activity,
  AlertTriangle,
  Bot,
  CheckCircle2,
  Clock3,
  Radio,
  Route,
  ShieldAlert,
  Users,
} from "lucide-react";

export const metrics = [
  {
    label: "Active Incidents",
    value: "3",
    trend: "2 High Priority",
    tone: "rose",
    icon: AlertTriangle,
  },
  {
    label: "Staffing Coverage",
    value: "85%",
    trend: "6% vs yesterday",
    tone: "emerald",
    icon: Users,
  },
  {
    label: "Risk Score",
    value: "42",
    trend: "Moderate Risk",
    tone: "amber",
    icon: ShieldAlert,
  },
  {
    label: "Open Routes",
    value: "18",
    trend: "2 At Risk",
    tone: "blue",
    icon: Route,
  },
] as const;

export const agentRuns = [
  {
    agent: "Staffing shortage tomorrow",
    status: "Completed",
    summary: "Today, 9:41 AM",
    time: "Today, 9:41 AM",
    tone: "emerald",
    icon: Users,
  },
  {
    agent: "Vehicle maintenance & callouts",
    status: "Completed",
    summary: "Today, 7:22 AM",
    time: "Today, 7:22 AM",
    tone: "emerald",
    icon: Radio,
  },
  {
    agent: "Safety incident investigation",
    status: "Completed",
    summary: "Yesterday, 4:15 PM",
    time: "Yesterday, 4:15 PM",
    tone: "emerald",
    icon: CheckCircle2,
  },
] as const;

export const timeline = [
  {
    title: "Intake parsed",
    detail: "Agent extracted 4 callouts, 2 incidents, 1 weather constraint.",
    time: "08:41",
    status: "done",
  },
  {
    title: "Coverage model running",
    detail: "Comparing role minimums against shift roster and route priority.",
    time: "08:42",
    status: "active",
  },
  {
    title: "Risk score updated",
    detail: "Labor gap plus incident severity pushed risk from 52 to 68.",
    time: "08:43",
    status: "done",
  },
  {
    title: "Executive brief generated",
    detail: "Drafted actions for ops lead, dispatch, and HR coordinator.",
    time: "08:44",
    status: "pending",
  },
];

export const historyRuns = [
  {
    scenario: "Morning callout surge",
    risk: 68,
    outcome: "Escalated",
    owner: "Ops Lead",
    time: "Today 08:44",
  },
  {
    scenario: "Route freeze risk",
    risk: 57,
    outcome: "Recovered",
    owner: "Dispatch",
    time: "Yesterday 16:10",
  },
  {
    scenario: "Overnight coverage dip",
    risk: 42,
    outcome: "Resolved",
    owner: "Workforce",
    time: "Mon 22:18",
  },
  {
    scenario: "Incident queue backlog",
    risk: 73,
    outcome: "Escalated",
    owner: "Command",
    time: "Fri 11:02",
  },
];

export const scenarioDefaults = [
  "5 operators called out tomorrow. 2 vehicles are unavailable. We still need coverage for 18 routes. One route has a safety-sensitive pickup window.",
];

export const demoScenarios = [
  {
    title: "Staffing Shortage",
    description: "5 operators called out. 2 vehicles unavailable. Need coverage for 18 routes.",
  },
  {
    title: "Safety Incident",
    description:
      "Vehicle reported emergency stop near a school zone. Operator reported unexpected pedestrian behavior. Route must continue with minimal delay.",
  },
  {
    title: "Route Disruption",
    description:
      "Heavy traffic and road closure affecting 6 routes. Two operators are nearing shift limits. Customer SLA risk is increasing.",
  },
] as const;

export const scenarioAgents = [
  {
    name: "Staffing Agent",
    analyzed: "Operator callouts, role coverage, standby labor options.",
    output: "5 operator gaps found. Recommend 3 standby operators and 2 overtime offers.",
  },
  {
    name: "Scheduling Agent",
    analyzed: "18 route assignments, vehicle availability, pickup window timing.",
    output: "Routes can stay covered by resequencing 4 routes and sharing 2 vehicle pools.",
  },
  {
    name: "Incident Agent",
    analyzed: "Safety-sensitive pickup window, escalation needs, service risk.",
    output: "Safety pickup needs priority dispatch owner and 30 minute monitoring cadence.",
  },
  {
    name: "Risk Agent",
    analyzed: "Coverage shortfall, vehicle constraint, safety window severity.",
    output: "Risk score set to 74 until standby staffing and vehicle swaps are confirmed.",
  },
  {
    name: "Executive Agent",
    analyzed: "Agent findings, command decisions, concise leadership brief.",
    output: "Approve standby outreach, resequence routes, assign safety pickup escalation.",
  },
] as const;

export const opsSignals = [
  { label: "Dispatch SLA", value: "94%", icon: Clock3 },
  { label: "Live Signals", value: "128", icon: Activity },
  { label: "AI Agents", value: "6", icon: Bot },
];
