export const REPO_FULL_NAME = "cloud-itonami/app-itonami-umisachi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-umisachi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.umisachimurakumo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUmisachi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Umisachi Murakumo Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Umisachi cloud-native application platform covering build artifacts, deployment targets, data pipelines, and social graph entities managed via Tauri and ClojureScript toolchains." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/umisachi-murakumo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BuildArtifact": "entityId",
  "DeploymentTarget": "entityId",
  "DataPipeline": "entityId",
  "SocialGraphNode": "entityId",
  "MurakumoModule": "entityId",
  "VendorPin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-build-artifact": {
    "objectType": "BuildArtifact",
    "primaryKey": "entityId"
  },
  "register-deployment-target": {
    "objectType": "DeploymentTarget",
    "primaryKey": "entityId"
  },
  "execute-data-pipeline": {
    "objectType": "DataPipeline",
    "primaryKey": "entityId"
  },
  "verify-social-graph-node": {
    "objectType": "SocialGraphNode",
    "primaryKey": "entityId"
  },
  "lock-vendor-pin": {
    "objectType": "VendorPin",
    "primaryKey": "entityId"
  },
  "enable-murakumo-module": {
    "objectType": "MurakumoModule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
