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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7536 under ADR-2608130100 and ADR-0093.",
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

export const objShoemakingCrewMember = defineObject({
  apiName: "ShoemakingCrewMember",
  displayName: "Shoemaking Crew Member",
  pluralDisplayName: "Shoemaking Crew Members",
  description: "A worker record in the shoemaking workshop, tracked under the governor-gated actor system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    roleCode: str(),
    certificationLevel: int(),
    activeStatus: bool(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopTask = defineObject({
  apiName: "WorkshopTask",
  displayName: "Workshop Task",
  pluralDisplayName: "Workshop Tasks",
  description: "A discrete production task within the shoemaking workflow, scheduled and governed by the coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    priorityTier: int(),
    completionStatus: bool(),
    scheduledStart: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSupplyRecord = defineObject({
  apiName: "MaterialSupplyRecord",
  displayName: "Material Supply Record",
  pluralDisplayName: "Material Supply Records",
  description: "A record tracking leather, adhesive, sole, and other raw materials used in shoemaking production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    quantityOnHand: dbl(),
    reorderThreshold: dbl(),
    supplyChainStatus: str(),
    lastRestockTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing governance decisions, approvals, and holds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    governorVerdict: str(),
    actorNodeId: str(),
    humanApproverId: str(),
    entryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A batch of shoemaking orders grouped for coordinated scheduling and material allocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    totalUnits: int(),
    deadlineDate: ts(),
    batchStatus: str(),
    respiratorySafetyCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedTaskToCrew = defineLink({
  apiName: "assignedTaskToCrew",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShoemakingCrewMember,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchContainsTask = defineLink({
  apiName: "batchContainsTask",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "batchTasks",
      displayName: "batchTasks",
      pluralDisplayName: "batchTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskConsumesMaterial = defineLink({
  apiName: "taskConsumesMaterial",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "consumedMaterials",
      displayName: "consumedMaterials",
      pluralDisplayName: "consumedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSupplyRecord,
    metadata: {
      apiName: "consumingTasks",
      displayName: "consumingTasks",
      pluralDisplayName: "consumingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsDecision = defineLink({
  apiName: "ledgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "recordedBatch",
      displayName: "recordedBatch",
      pluralDisplayName: "recordedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewMemberHandlesBatch = defineLink({
  apiName: "crewMemberHandlesBatch",
  one: {
    object: objShoemakingCrewMember,
    metadata: {
      apiName: "handledBatches",
      displayName: "handledBatches",
      pluralDisplayName: "handledBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "handlingCrewMembers",
      displayName: "handlingCrewMembers",
      pluralDisplayName: "handlingCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignTaskToCrew = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "assign-task-to-crew",
  displayName: "Assign Task to Crew",
  description: "Assigns a workshop task to a specific shoemaking crew member, respecting certification and governor constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveEscalatedDecision = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "approve-escalated-decision",
  displayName: "Approve Escalated Decision",
  description: "Human-in-the-loop approval of a decision that was escalated by the governor during the :request-approval state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    governorVerdict: reqStr(),
    actorNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerMaterialReorder = defineCreateObjectAction({
  objectType: objMaterialSupplyRecord,
  apiName: "trigger-material-reorder",
  displayName: "Trigger Material Reorder",
  description: "Initiates a reorder when material quantity falls below the reorder threshold, logged to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    quantityOnHand: reqDbl(),
    reorderThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "close-production-batch",
  displayName: "Close Production Batch",
  description: "Marks a production batch as completed after all constituent tasks are done and materials are reconciled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    totalUnits: reqInt(),
    deadlineDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceHardHold = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "place-hard-hold",
  displayName: "Place Hard Hold",
  description: "Enforces a hard invariant hold that always stops the actor pipeline, requiring manual governor intervention.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    governorVerdict: reqStr(),
    actorNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
