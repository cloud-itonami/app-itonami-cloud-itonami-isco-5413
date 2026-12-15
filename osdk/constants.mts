export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5413" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-541-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.facilityequipmentschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5413" as const;
export const ONTOLOGY_DISPLAY_NAME = "Correctional Facility Equipment & Scheduling Documentation" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for correctional facility equipment readiness records, staff shift/training scheduling, and non-weapon administrative logistics coordination under ISCO-08 5413." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/facility-equipment-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EquipmentReadinessRecord": "entityId",
  "StaffShiftSchedule": "entityId",
  "TrainingComplianceRecord": "entityId",
  "ProcurementCoordination": "entityId",
  "AuditLedgerEntry": "entityId",
  "FacilityZone": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "update-equipment-readiness": {
    "objectType": "EquipmentReadinessRecord",
    "primaryKey": "entityId"
  },
  "confirm-shift-coverage": {
    "objectType": "StaffShiftSchedule",
    "primaryKey": "entityId"
  },
  "record-training-completion": {
    "objectType": "TrainingComplianceRecord",
    "primaryKey": "entityId"
  },
  "approve-procurement-request": {
    "objectType": "ProcurementCoordination",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-facility-zone": {
    "objectType": "FacilityZone",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
