export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5120" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-512-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.culinarypracticeisco5120" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5120" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Culinary Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 5120 cook's independent practice, modelling prep-support robots, governor-gated actions, food-safety records, and order lifecycle under a robotics-first OSS business d" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/culinary-practice-isco-5120-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CulinaryActor": "actorId",
  "PrepSupportRobot": "robotId",
  "CulinaryGovernor": "governorId",
  "FoodSafetyRecord": "recordId",
  "OrderTicket": "ticketId",
  "PracticeLedger": "ledgerId"
} as const;
export const ACTION_BINDINGS = {
  "gate-high-risk-action": {
    "objectType": "CulinaryGovernor",
    "primaryKey": "governorId"
  },
  "log-temperature-event": {
    "objectType": "FoodSafetyRecord",
    "primaryKey": "recordId"
  },
  "fulfill-order-ticket": {
    "objectType": "OrderTicket",
    "primaryKey": "ticketId"
  },
  "calibrate-prep-robot": {
    "objectType": "PrepSupportRobot",
    "primaryKey": "robotId"
  },
  "reconcile-practice-ledger": {
    "objectType": "PracticeLedger",
    "primaryKey": "ledgerId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
