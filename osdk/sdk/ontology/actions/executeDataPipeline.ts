import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeDataPipeline {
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
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    outputFormat: {
      displayName: 'OutputFormat';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runCount: {
      displayName: 'RunCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceFormat: {
      displayName: 'SourceFormat';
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
   * Triggers execution of a data pipeline method and records the run timestamp and output.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly outputFormat?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineId: ActionParam.PrimitiveType<'string'>;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly runCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers execution of a data pipeline method and records the run timestamp and output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeDataPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeDataPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers execution of a data pipeline method and records the run timestamp and output.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} [outputFormat]
 * @param {ActionParam.PrimitiveType<"string">} pipelineId
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"integer">} [runCount]
 * @param {ActionParam.PrimitiveType<"string">} sourceFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeDataPipeline extends ActionDefinition<executeDataPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDataPipeline';
    description: 'Triggers execution of a data pipeline method and records the run timestamp and output.';
    displayName: 'Execute Data Pipeline';
    modifiedEntities: {
      DataPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: executeDataPipeline.ParamsDefinition;
    rid: 'ri.action.execute-data-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-data-pipeline';

    signatures: executeDataPipeline.Signatures;
  };
  apiName: 'executeDataPipeline';
  type: 'action';
  unsanitizedApiName: 'execute-data-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeDataPipeline: executeDataPipeline = {
  apiName: 'executeDataPipeline',
  type: 'action',
  unsanitizedApiName: 'execute-data-pipeline',
  osdkMetadata: $osdkMetadata,
};
