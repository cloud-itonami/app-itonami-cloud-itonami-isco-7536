import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveEscalatedDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorNodeId: {
      displayName: 'ActorNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionType: {
      displayName: 'DecisionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanApproverId: {
      displayName: 'HumanApproverId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Human-in-the-loop approval of a decision that was escalated by the governor during the :request-approval state.
   */
  export interface Params {
    readonly actorNodeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict: ActionParam.PrimitiveType<'string'>;

    readonly humanApproverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human-in-the-loop approval of a decision that was escalated by the governor during the :request-approval state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveEscalatedDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveEscalatedDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human-in-the-loop approval of a decision that was escalated by the governor during the :request-approval state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorNodeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [entryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorVerdict
 * @param {ActionParam.PrimitiveType<"string">} [humanApproverId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveEscalatedDecision extends ActionDefinition<approveEscalatedDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveEscalatedDecision';
    description: 'Human-in-the-loop approval of a decision that was escalated by the governor during the :request-approval state.';
    displayName: 'Approve Escalated Decision';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: approveEscalatedDecision.ParamsDefinition;
    rid: 'ri.action.approve-escalated-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-escalated-decision';

    signatures: approveEscalatedDecision.Signatures;
  };
  apiName: 'approveEscalatedDecision';
  type: 'action';
  unsanitizedApiName: 'approve-escalated-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveEscalatedDecision: approveEscalatedDecision = {
  apiName: 'approveEscalatedDecision',
  type: 'action',
  unsanitizedApiName: 'approve-escalated-decision',
  osdkMetadata: $osdkMetadata,
};
