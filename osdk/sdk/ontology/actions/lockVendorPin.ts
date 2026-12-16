import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lockVendorPin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lockedAt: {
      displayName: 'LockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    packageName: {
      displayName: 'PackageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinnedVersion: {
      displayName: 'PinnedVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Locks a vendor pin against version drift, computing and storing the validation digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked: ActionParam.PrimitiveType<'boolean'>;

    readonly lockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly packageName: ActionParam.PrimitiveType<'string'>;

    readonly pinnedVersion: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks a vendor pin against version drift, computing and storing the validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lockVendorPin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lockVendorPin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks a vendor pin against version drift, computing and storing the validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isLocked
 * @param {ActionParam.PrimitiveType<"timestamp">} [lockedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} packageName
 * @param {ActionParam.PrimitiveType<"string">} pinnedVersion
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface lockVendorPin extends ActionDefinition<lockVendorPin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lockVendorPin';
    description: 'Locks a vendor pin against version drift, computing and storing the validation digest.';
    displayName: 'Lock Vendor Pin';
    modifiedEntities: {
      VendorPin: {
        created: true;
        modified: false;
      };
    };
    parameters: lockVendorPin.ParamsDefinition;
    rid: 'ri.action.lock-vendor-pin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lock-vendor-pin';

    signatures: lockVendorPin.Signatures;
  };
  apiName: 'lockVendorPin';
  type: 'action';
  unsanitizedApiName: 'lock-vendor-pin';
  osdkMetadata: typeof $osdkMetadata;
}

export const lockVendorPin: lockVendorPin = {
  apiName: 'lockVendorPin',
  type: 'action',
  unsanitizedApiName: 'lock-vendor-pin',
  osdkMetadata: $osdkMetadata,
};
