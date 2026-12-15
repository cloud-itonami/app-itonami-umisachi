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
  description: "Common governed interface for cloud-itonami/app-itonami-umisachi under ADR-2608130100 and ADR-0093.",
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

export const objBuildArtifact = defineObject({
  apiName: "BuildArtifact",
  displayName: "Build Artifact",
  pluralDisplayName: "Build Artifacts",
  description: "A compiled or packaged output produced by the Tauri or Gradle build pipeline for a specific platform target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    platformTarget: str(),
    buildVersion: str(),
    artifactSizeBytes: int(),
    buildTimestamp: ts(),
    isSigned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentTarget = defineObject({
  apiName: "DeploymentTarget",
  displayName: "Deployment Target",
  pluralDisplayName: "Deployment Targets",
  description: "A runtime environment or device profile where Umisachi artifacts can be deployed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetId: str(),
    targetName: str(),
    targetType: str(),
    regionCode: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataPipeline = defineObject({
  apiName: "DataPipeline",
  displayName: "Data Pipeline",
  pluralDisplayName: "Data Pipelines",
  description: "A ClojureScript or nbb pipeline definition used to ingest, transform, or emit data for the Umisachi graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineId: str(),
    pipelineName: str(),
    sourceFormat: str(),
    outputFormat: str(),
    runCount: int(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialGraphNode = defineObject({
  apiName: "SocialGraphNode",
  displayName: "Social Graph Node",
  pluralDisplayName: "Social Graph Nodes",
  description: "An entity node in the Umisachi social graph representing a user, group, or content object.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    nodeType: str(),
    displayName: str(),
    connectionCount: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoModule = defineObject({
  apiName: "MurakumoModule",
  displayName: "Murakumo Module",
  pluralDisplayName: "Murakumo Modules",
  description: "A ClojureScript module within the Umisachi source tree that provides a specific capability or service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleId: str(),
    moduleName: str(),
    moduleNamespace: str(),
    dependencyCount: int(),
    lastModifiedAt: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorPin = defineObject({
  apiName: "VendorPin",
  displayName: "Vendor Pin",
  pluralDisplayName: "Vendor Pins",
  description: "A pinned dependency version recorded in PINS.json for reproducible builds across platforms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pinId: str(),
    packageName: str(),
    pinnedSha: str(),
    vendorScope: str(),
    pinTimestamp: ts(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeployedToTarget = defineLink({
  apiName: "deployedToTarget",
  one: {
    object: objBuildArtifact,
    metadata: {
      apiName: "deployedArtifacts",
      displayName: "deployedArtifacts",
      pluralDisplayName: "deployedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentTarget,
    metadata: {
      apiName: "deploymentTargets",
      displayName: "deploymentTargets",
      pluralDisplayName: "deploymentTargets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesOutput = defineLink({
  apiName: "producesOutput",
  one: {
    object: objDataPipeline,
    metadata: {
      apiName: "outputNodes",
      displayName: "outputNodes",
      pluralDisplayName: "outputNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialGraphNode,
    metadata: {
      apiName: "producingPipelines",
      displayName: "producingPipelines",
      pluralDisplayName: "producingPipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependsOnModule = defineLink({
  apiName: "dependsOnModule",
  one: {
    object: objMurakumoModule,
    metadata: {
      apiName: "vendorPins",
      displayName: "vendorPins",
      pluralDisplayName: "vendorPins",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendorPin,
    metadata: {
      apiName: "dependentModules",
      displayName: "dependentModules",
      pluralDisplayName: "dependentModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunsOnPipeline = defineLink({
  apiName: "runsOnPipeline",
  one: {
    object: objSocialGraphNode,
    metadata: {
      apiName: "relatedPipelines",
      displayName: "relatedPipelines",
      pluralDisplayName: "relatedPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataPipeline,
    metadata: {
      apiName: "graphNodes",
      displayName: "graphNodes",
      pluralDisplayName: "graphNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsEnvironment = defineLink({
  apiName: "targetsEnvironment",
  one: {
    object: objMurakumoModule,
    metadata: {
      apiName: "targetEnvironments",
      displayName: "targetEnvironments",
      pluralDisplayName: "targetEnvironments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentTarget,
    metadata: {
      apiName: "supportingModules",
      displayName: "supportingModules",
      pluralDisplayName: "supportingModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromoteBuildArtifact = defineCreateObjectAction({
  objectType: objBuildArtifact,
  apiName: "promote-build-artifact",
  displayName: "Promote Build Artifact",
  description: "Promotes a build artifact to a signed, deployable state and links it to a deployment target.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    platformTarget: reqStr(),
    buildVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDeploymentTarget = defineCreateObjectAction({
  objectType: objDeploymentTarget,
  apiName: "register-deployment-target",
  displayName: "Register Deployment Target",
  description: "Registers a new deployment target environment and validates its connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetId: reqStr(),
    targetName: reqStr(),
    targetType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteDataPipeline = defineCreateObjectAction({
  objectType: objDataPipeline,
  apiName: "execute-data-pipeline",
  displayName: "Execute Data Pipeline",
  description: "Triggers execution of a data pipeline method and records the run timestamp and output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineId: reqStr(),
    pipelineName: reqStr(),
    sourceFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySocialGraphNode = defineCreateObjectAction({
  objectType: objSocialGraphNode,
  apiName: "verify-social-graph-node",
  displayName: "Verify Social Graph Node",
  description: "Marks a social graph node as verified after identity resolution via DID.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeId: reqStr(),
    nodeType: reqStr(),
    displayName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockVendorPin = defineCreateObjectAction({
  objectType: objVendorPin,
  apiName: "lock-vendor-pin",
  displayName: "Lock Vendor Pin",
  description: "Locks a vendor pin to prevent automatic updates and enforces reproducible builds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pinId: reqStr(),
    packageName: reqStr(),
    pinnedSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableMurakumoModule = defineCreateObjectAction({
  objectType: objMurakumoModule,
  apiName: "enable-murakumo-module",
  displayName: "Enable Murakumo Module",
  description: "Enables a Murakumo module and validates its dependency graph before activation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleId: reqStr(),
    moduleName: reqStr(),
    moduleNamespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
