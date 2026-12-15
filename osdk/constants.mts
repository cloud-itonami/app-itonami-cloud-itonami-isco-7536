export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7536" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-753-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shoemakingworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7536" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shoemaking Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated actor that manages crew scheduling, task assignment, material supply coordination, and audit-ledger compliance in an ISCO-08 7536 shoemaking workshop." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shoemaking-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShoemakingCrewMember": "entityId",
  "WorkshopTask": "entityId",
  "MaterialSupplyRecord": "entityId",
  "AuditLedgerEntry": "entityId",
  "ProductionBatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-task-to-crew": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  },
  "approve-escalated-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "trigger-material-reorder": {
    "objectType": "MaterialSupplyRecord",
    "primaryKey": "entityId"
  },
  "close-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "place-hard-hold": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
