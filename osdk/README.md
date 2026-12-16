<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-umisachi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-umisachi-v1`
- **Display Name**: Umisachi Shipyard Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `umisachiShipyardOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `umisachiShipyardOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VendorPin` (PK: `entityId`) — A pinned dependency version locked in the vendor manifest for reproducible builds.
- `BuildArtifact` (PK: `entityId`) — A compiled output from the Tauri or Android build pipeline, tracked through promotion stages.
- `DeploymentTarget` (PK: `entityId`) — A registered environment or device where build artifacts can be deployed.
- `SocialGraphNode` (PK: `entityId`) — A node in the Umisachi social graph, verified through the datom_emit pipeline.
- `PipelineRun` (PK: `entityId`) — A single execution of the Tatara data pipeline, tracking ingest, plan, and publish stages.
- `MurakumoModule` (PK: `entityId`) — A feature module in the Umisachi app that can be enabled or disabled per deployment target.
