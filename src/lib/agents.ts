export type OpsAgentStatus = "complete";

export type OpsAgentOutput = {
  agentName: string;
  status: OpsAgentStatus;
  findings: string[];
  recommendations: string[];
  confidenceScore: number;
};

export type RiskAgentOutput = OpsAgentOutput & {
  riskScore: number;
  incidentSeverity: "low" | "medium" | "high" | "critical";
};

export type OpsAgentRunResult = {
  input: string;
  agents: {
    staffing: OpsAgentOutput;
    scheduling: OpsAgentOutput;
    incident: OpsAgentOutput;
    risk: RiskAgentOutput;
    executive: OpsAgentOutput;
  };
  staffingPlan: string[];
  scheduleChanges: string[];
  incidentSeverity: RiskAgentOutput["incidentSeverity"];
  riskScore: number;
  executiveSummary: string;
  recommendedNextActions: string[];
};

type PreviousAgentOutputs = Partial<OpsAgentRunResult["agents"]>;

function includesAny(input: string, terms: string[]) {
  const normalizedInput = input.toLowerCase();
  return terms.some((term) => normalizedInput.includes(term));
}

function extractFirstNumber(input: string, fallback: number) {
  const match = input.match(/\d+/);
  return match ? Number(match[0]) : fallback;
}

export function staffingAgent(input: string): OpsAgentOutput {
  const calloutCount = includesAny(input, ["called out", "callout", "absent"])
    ? extractFirstNumber(input, 5)
    : 2;

  return {
    agentName: "Staffing Agent",
    status: "complete",
    findings: [
      `${calloutCount} operator gaps create coverage pressure across route launch and recovery windows.`,
      "Route count requires dispatcher, driver, and dock coordination before first wave dispatch.",
      "Standby pool and overtime list can likely cover most gaps without canceling routes.",
    ],
    recommendations: [
      `Activate ${Math.min(calloutCount, 3)} standby operators for priority routes.`,
      "Offer targeted overtime to qualified operators already assigned to adjacent zones.",
      "Hold one flex operator for exception handling and safety-sensitive support.",
    ],
    confidenceScore: 88,
  };
}

export function schedulingAgent(input: string): OpsAgentOutput {
  const routeCount = includesAny(input, ["routes", "route"]) ? extractFirstNumber(input, 18) : 12;
  const vehicleConstraint = includesAny(input, ["vehicle", "vehicles", "truck", "van"]);

  return {
    agentName: "Scheduling Agent",
    status: "complete",
    findings: [
      `${routeCount} routes remain in scope for tomorrow's operating plan.`,
      vehicleConstraint
        ? "Vehicle capacity is constrained and will affect route sequencing."
        : "Vehicle capacity appears stable based on available scenario data.",
      "Route coverage is feasible if lower-priority stops are resequenced behind critical pickups.",
    ],
    recommendations: [
      "Resequence routes by pickup window, service priority, and driver qualification.",
      "Pair nearby low-density routes to reduce vehicle demand during peak launch.",
      "Reserve backup vehicle capacity for route failure recovery until midday.",
    ],
    confidenceScore: vehicleConstraint ? 84 : 90,
  };
}

export function incidentAgent(input: string): OpsAgentOutput {
  const safetySensitive = includesAny(input, ["safety-sensitive", "safety", "critical"]);

  return {
    agentName: "Incident Agent",
    status: "complete",
    findings: [
      safetySensitive
        ? "Scenario includes a safety-sensitive pickup window requiring active supervision."
        : "No explicit safety-sensitive incident found in scenario text.",
      "Late route launch could create customer escalation risk if pickup window slips.",
      "Incident owner should track route status until pickup confirmation is complete.",
    ],
    recommendations: [
      "Assign an operations lead to monitor the safety-sensitive route.",
      "Create a dispatcher checkpoint 30 minutes before the pickup window.",
      "Prepare escalation script for customer contact if ETA risk exceeds 10 minutes.",
    ],
    confidenceScore: safetySensitive ? 91 : 78,
  };
}

export function riskAgent(
  input: string,
  previousAgentOutputs: PreviousAgentOutputs,
): RiskAgentOutput {
  const hasCallouts = includesAny(input, ["called out", "callout", "absent"]);
  const hasVehicleIssue = includesAny(input, ["unavailable", "vehicle", "vehicles"]);
  const hasSafetyRisk = includesAny(input, ["safety-sensitive", "safety", "critical"]);
  const staffingConfidence = previousAgentOutputs.staffing?.confidenceScore ?? 80;
  const schedulingConfidence = previousAgentOutputs.scheduling?.confidenceScore ?? 80;
  const baseRisk =
    38 +
    (hasCallouts ? 15 : 0) +
    (hasVehicleIssue ? 12 : 0) +
    (hasSafetyRisk ? 14 : 0) +
    (staffingConfidence < 85 ? 4 : 0) +
    (schedulingConfidence < 85 ? 4 : 0);
  const riskScore = Math.min(100, Math.max(1, baseRisk));
  const incidentSeverity =
    riskScore >= 85 ? "critical" : riskScore >= 70 ? "high" : riskScore >= 45 ? "medium" : "low";

  return {
    agentName: "Risk Agent",
    status: "complete",
    findings: [
      `Composite operational risk score is ${riskScore}/100.`,
      `Incident severity classified as ${incidentSeverity}.`,
      "Main risk drivers are staffing gap, vehicle constraint, and pickup window sensitivity.",
    ],
    recommendations: [
      "Confirm standby staffing before route release.",
      "Lock replacement vehicle assignments before dispatch wave one.",
      "Re-score risk after staffing and vehicle constraints are confirmed.",
    ],
    confidenceScore: 86,
    riskScore,
    incidentSeverity,
  };
}

export function executiveAgent(
  input: string,
  previousAgentOutputs: PreviousAgentOutputs,
): OpsAgentOutput {
  const riskScore = previousAgentOutputs.risk?.riskScore ?? 68;
  const severity = previousAgentOutputs.risk?.incidentSeverity ?? "medium";

  return {
    agentName: "Executive Agent",
    status: "complete",
    findings: [
      `Fleet plan can remain serviceable with active intervention; current risk is ${riskScore}/100.`,
      `Incident severity is ${severity}, driven by coverage gaps and safety-sensitive timing.`,
      "Fastest stabilizing move is staffing confirmation plus route resequencing.",
    ],
    recommendations: [
      "Approve standby outreach and targeted overtime immediately.",
      "Authorize dispatcher to resequence routes around the safety-sensitive pickup.",
      "Require manager review if risk remains above 70 after staffing confirmation.",
    ],
    confidenceScore: input.trim().length > 40 ? 89 : 72,
  };
}

export function runOpsAgents(input: string): OpsAgentRunResult {
  const staffing = staffingAgent(input);
  const scheduling = schedulingAgent(input);
  const incident = incidentAgent(input);
  const risk = riskAgent(input, { staffing, scheduling, incident });
  const executive = executiveAgent(input, { staffing, scheduling, incident, risk });

  return {
    input,
    agents: {
      staffing,
      scheduling,
      incident,
      risk,
      executive,
    },
    staffingPlan: [
      "Call 3 standby operators for early route wave coverage.",
      "Offer overtime to 2 qualified operators in adjacent route zones.",
      "Keep 1 flex operator assigned to recovery and safety-sensitive pickup support.",
    ],
    scheduleChanges: [
      "Resequence 18 routes by pickup window, service priority, and vehicle availability.",
      "Pair two low-density routes to offset unavailable vehicles.",
      "Move the safety-sensitive pickup into a protected dispatch block with manager oversight.",
    ],
    incidentSeverity: risk.incidentSeverity,
    riskScore: risk.riskScore,
    executiveSummary:
      "Fleet operations can preserve route coverage if standby staffing, vehicle reassignment, and safety pickup monitoring are executed before dispatch. Risk remains elevated until coverage and vehicle constraints are confirmed.",
    recommendedNextActions: [
      "Confirm standby operators and overtime acceptance.",
      "Assign replacement vehicles and publish revised route sequence.",
      "Name an incident owner for the safety-sensitive pickup window.",
      "Re-run risk scoring after staffing and vehicle status updates.",
    ],
  };
}
