import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3142 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFarmRegistry = defineObject({
  apiName: "FarmRegistry",
  displayName: "Farm Registry",
  pluralDisplayName: "Farm Registrys",
  description: "A registered farm that is the subject of technician proposals and field operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    farmName: str(),
    regionCode: str(),
    totalAreaHectares: dbl(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnicianProfile = defineObject({
  apiName: "TechnicianProfile",
  displayName: "Technician Profile",
  pluralDisplayName: "Technician Profiles",
  description: "A registered agricultural technician who proposes field actions under the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    technicianName: str(),
    iscoCode: str(),
    certificationLevel: str(),
    yearsOfService: int(),
    lastActiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldProposal = defineObject({
  apiName: "FieldProposal",
  displayName: "Field Proposal",
  pluralDisplayName: "Field Proposals",
  description: "A proposal by a technician for a specific field action such as a site assessment, soil test, or pest risk flag.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    description: str(),
    riskLevel: str(),
    submittedAt: ts(),
    requiresSignOff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The decision record produced by the Technician Governor when gating a field proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    decidedAt: ts(),
    escalationRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskEscalation = defineObject({
  apiName: "RiskEscalation",
  displayName: "Risk Escalation",
  pluralDisplayName: "Risk Escalations",
  description: "An escalation record for risk-critical proposals requiring human sign-off from a technician or supervisor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    escalatedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteVisitSchedule = defineObject({
  apiName: "SiteVisitSchedule",
  displayName: "Site Visit Schedule",
  pluralDisplayName: "Site Visit Schedules",
  description: "A scheduled site visit for a farm, proposed by a technician and gated by the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    visitPurpose: str(),
    estimatedDurationMinutes: int(),
    visitConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFarmHasProposals = defineLink({
  apiName: "farmHasProposals",
  one: {
    object: objFarmRegistry,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldProposal,
    metadata: {
      apiName: "farm",
      displayName: "farm",
      pluralDisplayName: "farm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTechnicianSubmittedProposals = defineLink({
  apiName: "technicianSubmittedProposals",
  one: {
    object: objTechnicianProfile,
    metadata: {
      apiName: "submittedProposals",
      displayName: "submittedProposals",
      pluralDisplayName: "submittedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldProposal,
    metadata: {
      apiName: "submittingTechnician",
      displayName: "submittingTechnician",
      pluralDisplayName: "submittingTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalReceivedDecision = defineLink({
  apiName: "proposalReceivedDecision",
  one: {
    object: objFieldProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionTriggeredEscalation = defineLink({
  apiName: "decisionTriggeredEscalation",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "escalations",
      displayName: "escalations",
      pluralDisplayName: "escalations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskEscalation,
    metadata: {
      apiName: "triggeringDecision",
      displayName: "triggeringDecision",
      pluralDisplayName: "triggeringDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFarmHasVisitSchedule = defineLink({
  apiName: "farmHasVisitSchedule",
  one: {
    object: objFarmRegistry,
    metadata: {
      apiName: "visitSchedules",
      displayName: "visitSchedules",
      pluralDisplayName: "visitSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteVisitSchedule,
    metadata: {
      apiName: "farm",
      displayName: "farm",
      pluralDisplayName: "farm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitFieldProposal = defineCreateObjectAction({
  objectType: objFieldProposal,
  apiName: "submit-field-proposal",
  displayName: "Submit Field Proposal",
  description: "Allows a technician to submit a new field proposal for a registered farm, initiating the governor gating process.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    description: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateProposalDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "gate-proposal-decision",
  displayName: "Gate Proposal Decision",
  description: "Records the Technician Governor's decision on a submitted field proposal (approve, reject, or escalate).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateRiskFlag = defineCreateObjectAction({
  objectType: objRiskEscalation,
  apiName: "escalate-risk-flag",
  displayName: "Escalate Risk Flag",
  description: "Raises a risk escalation for a risk-critical proposal requiring human sign-off.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    escalatedAt: reqTs(),
    resolvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleSiteVisit = defineCreateObjectAction({
  objectType: objSiteVisitSchedule,
  apiName: "schedule-site-visit",
  displayName: "Schedule Site Visit",
  description: "Creates a new site visit schedule entry for a farm, pending governor confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    visitPurpose: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveRiskEscalation = defineCreateObjectAction({
  objectType: objRiskEscalation,
  apiName: "resolve-risk-escalation",
  displayName: "Resolve Risk Escalation",
  description: "Marks an open risk escalation as resolved after human sign-off has been obtained.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    escalatedAt: reqTs(),
    resolvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
