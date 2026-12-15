import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibratePrepRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firmwareVersion: {
      displayName: 'FirmwareVersion';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    model: {
      displayName: 'Model';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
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
    uptimeHours: {
      displayName: 'UptimeHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a sensor recalibration cycle on the prep-support robot and updates the lastCalibration timestamp.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firmwareVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibration: ActionParam.PrimitiveType<'timestamp'>;

    readonly model: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimeHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a sensor recalibration cycle on the prep-support robot and updates the lastCalibration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibratePrepRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibratePrepRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a sensor recalibration cycle on the prep-support robot and updates the lastCalibration timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} firmwareVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibration
 * @param {ActionParam.PrimitiveType<"string">} model
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} [uptimeHours]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibratePrepRobot extends ActionDefinition<calibratePrepRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibratePrepRobot';
    description: 'Triggers a sensor recalibration cycle on the prep-support robot and updates the lastCalibration timestamp.';
    displayName: 'Calibrate Prep Robot';
    modifiedEntities: {
      PrepSupportRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibratePrepRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-prep-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-prep-robot';

    signatures: calibratePrepRobot.Signatures;
  };
  apiName: 'calibratePrepRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-prep-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibratePrepRobot: calibratePrepRobot = {
  apiName: 'calibratePrepRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-prep-robot',
  osdkMetadata: $osdkMetadata,
};
