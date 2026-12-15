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
      nullable: true;
      type: 'boolean';
    };
    packageName: {
      displayName: 'PackageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinId: {
      displayName: 'PinId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinnedSha: {
      displayName: 'PinnedSha';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinTimestamp: {
      displayName: 'PinTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    vendorScope: {
      displayName: 'VendorScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Locks a vendor pin to prevent automatic updates and enforces reproducible builds.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly packageName: ActionParam.PrimitiveType<'string'>;

    readonly pinId: ActionParam.PrimitiveType<'string'>;

    readonly pinnedSha: ActionParam.PrimitiveType<'string'>;

    readonly pinTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorScope?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks a vendor pin to prevent automatic updates and enforces reproducible builds.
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
 * Locks a vendor pin to prevent automatic updates and enforces reproducible builds.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"string">} packageName
 * @param {ActionParam.PrimitiveType<"string">} pinId
 * @param {ActionParam.PrimitiveType<"string">} pinnedSha
 * @param {ActionParam.PrimitiveType<"timestamp">} [pinTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vendorScope]
 */
export interface lockVendorPin extends ActionDefinition<lockVendorPin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lockVendorPin';
    description: 'Locks a vendor pin to prevent automatic updates and enforces reproducible builds.';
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
