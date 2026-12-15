import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmShiftCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedStaffId: {
      displayName: 'AssignedStaffId';
      multiplicity: false;
      nullable: true;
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
    isCoverageConfirmed: {
      displayName: 'IsCoverageConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Verifies and confirms that a scheduled shift has adequate staffing coverage for the assigned facility zone.
   */
  export interface Params {
    readonly assignedStaffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCoverageConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies and confirms that a scheduled shift has adequate staffing coverage for the assigned facility zone.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmShiftCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmShiftCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies and confirms that a scheduled shift has adequate staffing coverage for the assigned facility zone.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedStaffId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCoverageConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmShiftCoverage extends ActionDefinition<confirmShiftCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmShiftCoverage';
    description: 'Verifies and confirms that a scheduled shift has adequate staffing coverage for the assigned facility zone.';
    displayName: 'Confirm Shift Coverage';
    modifiedEntities: {
      StaffShiftSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmShiftCoverage.ParamsDefinition;
    rid: 'ri.action.confirm-shift-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-shift-coverage';

    signatures: confirmShiftCoverage.Signatures;
  };
  apiName: 'confirmShiftCoverage';
  type: 'action';
  unsanitizedApiName: 'confirm-shift-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmShiftCoverage: confirmShiftCoverage = {
  apiName: 'confirmShiftCoverage',
  type: 'action',
  unsanitizedApiName: 'confirm-shift-coverage',
  osdkMetadata: $osdkMetadata,
};
