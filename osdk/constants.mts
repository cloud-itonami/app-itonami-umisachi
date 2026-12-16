export const REPO_FULL_NAME = "cloud-itonami/app-itonami-umisachi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-umisachi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.umisachishipyardops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUmisachi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Umisachi Shipyard Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Umisachi cross-platform build and deployment pipeline, governing vendor pins, build artifacts, deployment targets, and social graph nodes across Tauri and Android toolchains." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "umisachiShipyardOpsToRepositoryAnchor",
    "fromObject": "VendorPin",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "umisachiShipyardOpsToCanonicalParent",
    "fromObject": "VendorPin",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/umisachi-shipyard-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VendorPin": "entityId",
  "BuildArtifact": "entityId",
  "DeploymentTarget": "entityId",
  "SocialGraphNode": "entityId",
  "PipelineRun": "entityId",
  "MurakumoModule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "lock-vendor-pin": {
    "objectType": "VendorPin",
    "primaryKey": "entityId"
  },
  "promote-build-artifact": {
    "objectType": "BuildArtifact",
    "primaryKey": "entityId"
  },
  "register-deployment-target": {
    "objectType": "DeploymentTarget",
    "primaryKey": "entityId"
  },
  "verify-social-graph-node": {
    "objectType": "SocialGraphNode",
    "primaryKey": "entityId"
  },
  "enable-murakumo-module": {
    "objectType": "MurakumoModule",
    "primaryKey": "entityId"
  },
  "execute-data-pipeline": {
    "objectType": "PipelineRun",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
