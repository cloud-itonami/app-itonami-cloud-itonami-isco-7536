import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerMaterialReorder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    lastRestockTimestamp: {
      displayName: 'LastRestockTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reorderThreshold: {
      displayName: 'ReorderThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    supplyChainStatus: {
      displayName: 'SupplyChainStatus';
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
   * Initiates a reorder when material quantity falls below the reorder threshold, logged to the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly quantityOnHand: ActionParam.PrimitiveType<'double'>;

    readonly reorderThreshold: ActionParam.PrimitiveType<'double'>;

    readonly supplyChainStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a reorder when material quantity falls below the reorder threshold, logged to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerMaterialReorder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerMaterialReorder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a reorder when material quantity falls below the reorder threshold, logged to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"double">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"double">} reorderThreshold
 * @param {ActionParam.PrimitiveType<"string">} [supplyChainStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerMaterialReorder extends ActionDefinition<triggerMaterialReorder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerMaterialReorder';
    description: 'Initiates a reorder when material quantity falls below the reorder threshold, logged to the audit ledger.';
    displayName: 'Trigger Material Reorder';
    modifiedEntities: {
      MaterialSupplyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerMaterialReorder.ParamsDefinition;
    rid: 'ri.action.trigger-material-reorder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-material-reorder';

    signatures: triggerMaterialReorder.Signatures;
  };
  apiName: 'triggerMaterialReorder';
  type: 'action';
  unsanitizedApiName: 'trigger-material-reorder';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerMaterialReorder: triggerMaterialReorder = {
  apiName: 'triggerMaterialReorder',
  type: 'action',
  unsanitizedApiName: 'trigger-material-reorder',
  osdkMetadata: $osdkMetadata,
};
