import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteBuildArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactSizeBytes: {
      displayName: 'ArtifactSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    buildVersion: {
      displayName: 'BuildVersion';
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
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    platformTarget: {
      displayName: 'PlatformTarget';
      multiplicity: false;
      nullable: false;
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
   * Promotes a build artifact to a signed, deployable state and links it to a deployment target.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly artifactSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly buildVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly platformTarget: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a build artifact to a signed, deployable state and links it to a deployment target.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteBuildArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteBuildArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a build artifact to a signed, deployable state and links it to a deployment target.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"integer">} [artifactSizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} buildVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"string">} platformTarget
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteBuildArtifact extends ActionDefinition<promoteBuildArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteBuildArtifact';
    description: 'Promotes a build artifact to a signed, deployable state and links it to a deployment target.';
    displayName: 'Promote Build Artifact';
    modifiedEntities: {
      BuildArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteBuildArtifact.ParamsDefinition;
    rid: 'ri.action.promote-build-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-build-artifact';

    signatures: promoteBuildArtifact.Signatures;
  };
  apiName: 'promoteBuildArtifact';
  type: 'action';
  unsanitizedApiName: 'promote-build-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteBuildArtifact: promoteBuildArtifact = {
  apiName: 'promoteBuildArtifact',
  type: 'action',
  unsanitizedApiName: 'promote-build-artifact',
  osdkMetadata: $osdkMetadata,
};
