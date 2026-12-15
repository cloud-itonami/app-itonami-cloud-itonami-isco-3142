export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3142" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-314-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.agritechnicianisco3142" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3142" as const;
export const ONTOLOGY_DISPLAY_NAME = "Agricultural Technician Proposal Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 3142 Agricultural Technicians, where technicians propose field actions (site assessments, soil testing, pest risk flags, visit scheduling) for registered farms unde" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/agri-technician-isco-3142-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmRegistry": "entityId",
  "TechnicianProfile": "entityId",
  "FieldProposal": "entityId",
  "GovernorDecision": "entityId",
  "RiskEscalation": "entityId",
  "SiteVisitSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-field-proposal": {
    "objectType": "FieldProposal",
    "primaryKey": "entityId"
  },
  "gate-proposal-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "escalate-risk-flag": {
    "objectType": "RiskEscalation",
    "primaryKey": "entityId"
  },
  "schedule-site-visit": {
    "objectType": "SiteVisitSchedule",
    "primaryKey": "entityId"
  },
  "resolve-risk-escalation": {
    "objectType": "RiskEscalation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
