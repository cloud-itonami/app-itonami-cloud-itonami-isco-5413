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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5413 under ADR-2608130100 and ADR-0093.",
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

export const objEquipmentReadinessRecord = defineObject({
  apiName: "EquipmentReadinessRecord",
  displayName: "Equipment Readiness Record",
  pluralDisplayName: "Equipment Readiness Records",
  description: "Tracks the operational readiness state of non-weapon facility equipment including security systems, communication devices, and administrative hardware.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentCategory: str(),
    readinessStatus: str(),
    lastInspectionTimestamp: ts(),
    inspectionScore: dbl(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftSchedule = defineObject({
  apiName: "StaffShiftSchedule",
  displayName: "Staff Shift Schedule",
  pluralDisplayName: "Staff Shift Schedules",
  description: "Manages shift assignments, coverage gaps, and scheduling compliance for correctional facility personnel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftDate: ts(),
    shiftStart: ts(),
    shiftEnd: ts(),
    assignedStaffId: str(),
    isCoverageConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrainingComplianceRecord = defineObject({
  apiName: "TrainingComplianceRecord",
  displayName: "Training Compliance Record",
  pluralDisplayName: "Training Compliance Records",
  description: "Documents mandatory training completion, certification status, and regulatory compliance tracking for facility staff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trainingType: str(),
    completionDate: ts(),
    certificationExpiry: ts(),
    complianceScore: dbl(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementCoordination = defineObject({
  apiName: "ProcurementCoordination",
  displayName: "Procurement Coordination",
  pluralDisplayName: "Procurement Coordinations",
  description: "Tracks non-weapon facility equipment procurement requests, vendor coordination, and acquisition approval workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    estimatedCost: dbl(),
    requestDate: ts(),
    approvalStatus: str(),
    isGovernorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable record of all governor-gated actions, equipment changes, and scheduling modifications for accountability and transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    timestamp: ts(),
    governorDecision: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityZone = defineObject({
  apiName: "FacilityZone",
  displayName: "Facility Zone",
  pluralDisplayName: "Facility Zones",
  description: "Defines operational zones within the correctional facility used to scope equipment assignments, scheduling coverage, and access documentation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    zoneType: str(),
    capacity: int(),
    isActive: bool(),
    lastAccessLogTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEquipmentAssignedToZone = defineLink({
  apiName: "equipmentAssignedToZone",
  one: {
    object: objEquipmentReadinessRecord,
    metadata: {
      apiName: "zoneRecords",
      displayName: "zoneRecords",
      pluralDisplayName: "zoneRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityZone,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftScheduleForStaffTraining = defineLink({
  apiName: "shiftScheduleForStaffTraining",
  one: {
    object: objStaffShiftSchedule,
    metadata: {
      apiName: "trainingRecords",
      displayName: "trainingRecords",
      pluralDisplayName: "trainingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainingComplianceRecord,
    metadata: {
      apiName: "shiftSchedules",
      displayName: "shiftSchedules",
      pluralDisplayName: "shiftSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementForEquipment = defineLink({
  apiName: "procurementForEquipment",
  one: {
    object: objProcurementCoordination,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentReadinessRecord,
    metadata: {
      apiName: "procurementRecords",
      displayName: "procurementRecords",
      pluralDisplayName: "procurementRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditTrailForAction = defineLink({
  apiName: "auditTrailForAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentReadinessRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkZoneCoverageForShift = defineLink({
  apiName: "zoneCoverageForShift",
  one: {
    object: objFacilityZone,
    metadata: {
      apiName: "shiftSchedules",
      displayName: "shiftSchedules",
      pluralDisplayName: "shiftSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffShiftSchedule,
    metadata: {
      apiName: "zoneRecords",
      displayName: "zoneRecords",
      pluralDisplayName: "zoneRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionUpdateEquipmentReadiness = defineCreateObjectAction({
  objectType: objEquipmentReadinessRecord,
  apiName: "update-equipment-readiness",
  displayName: "Update Equipment Readiness",
  description: "Records a new inspection result and updates the operational readiness status of a non-weapon facility equipment item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentCategory: reqStr(),
    readinessStatus: reqStr(),
    lastInspectionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmShiftCoverage = defineCreateObjectAction({
  objectType: objStaffShiftSchedule,
  apiName: "confirm-shift-coverage",
  displayName: "Confirm Shift Coverage",
  description: "Verifies and confirms that a scheduled shift has adequate staffing coverage for the assigned facility zone.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftDate: reqTs(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTrainingCompletion = defineCreateObjectAction({
  objectType: objTrainingComplianceRecord,
  apiName: "record-training-completion",
  displayName: "Record Training Completion",
  description: "Logs a staff member's completion of mandatory training and updates certification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trainingType: reqStr(),
    completionDate: reqTs(),
    certificationExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveProcurementRequest = defineCreateObjectAction({
  objectType: objProcurementCoordination,
  apiName: "approve-procurement-request",
  displayName: "Approve Procurement Request",
  description: "Governor-gated approval workflow for non-weapon facility equipment procurement requests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    estimatedCost: reqDbl(),
    requestDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing future modification to ensure accountability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateFacilityZone = defineCreateObjectAction({
  objectType: objFacilityZone,
  apiName: "activate-facility-zone",
  displayName: "Activate Facility Zone",
  description: "Enables a facility zone for operational use and begins tracking equipment assignments and shift coverage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneName: reqStr(),
    zoneType: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
