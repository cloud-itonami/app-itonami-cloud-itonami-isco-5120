import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logTemperatureEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    eventCategory: {
      displayName: 'EventCategory';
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
    isBreach: {
      displayName: 'IsBreach';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Appends a new temperature measurement to the food-safety audit ledger from the prep-support robot's telemetry stream.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventCategory: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBreach?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new temperature measurement to the food-safety audit ledger from the prep-support robot's telemetry stream.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logTemperatureEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logTemperatureEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new temperature measurement to the food-safety audit ledger from the prep-support robot's telemetry stream.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventCategory
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBreach]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logTemperatureEvent extends ActionDefinition<logTemperatureEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logTemperatureEvent';
    description: "Appends a new temperature measurement to the food-safety audit ledger from the prep-support robot's telemetry stream.";
    displayName: 'Log Temperature Event';
    modifiedEntities: {
      FoodSafetyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logTemperatureEvent.ParamsDefinition;
    rid: 'ri.action.log-temperature-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-temperature-event';

    signatures: logTemperatureEvent.Signatures;
  };
  apiName: 'logTemperatureEvent';
  type: 'action';
  unsanitizedApiName: 'log-temperature-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logTemperatureEvent: logTemperatureEvent = {
  apiName: 'logTemperatureEvent',
  type: 'action',
  unsanitizedApiName: 'log-temperature-event',
  osdkMetadata: $osdkMetadata,
};
