import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillOrderTicket {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    allergenFlags: {
      displayName: 'AllergenFlags';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerName: {
      displayName: 'CustomerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dishDescription: {
      displayName: 'DishDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedMinutes: {
      displayName: 'EstimatedMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ticketId: {
      displayName: 'TicketId';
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
   * Marks an order ticket as fulfilled after the actor and robot have completed preparation and plating.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly allergenFlags: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerName: ActionParam.PrimitiveType<'string'>;

    readonly dishDescription: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly placedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ticketId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an order ticket as fulfilled after the actor and robot have completed preparation and plating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillOrderTicket.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillOrderTicket.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an order ticket as fulfilled after the actor and robot have completed preparation and plating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"string">} allergenFlags
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} customerName
 * @param {ActionParam.PrimitiveType<"string">} dishDescription
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedMinutes]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [placedAt]
 * @param {ActionParam.PrimitiveType<"string">} ticketId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillOrderTicket extends ActionDefinition<fulfillOrderTicket.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillOrderTicket';
    description: 'Marks an order ticket as fulfilled after the actor and robot have completed preparation and plating.';
    displayName: 'Fulfill Order Ticket';
    modifiedEntities: {
      OrderTicket: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillOrderTicket.ParamsDefinition;
    rid: 'ri.action.fulfill-order-ticket';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-order-ticket';

    signatures: fulfillOrderTicket.Signatures;
  };
  apiName: 'fulfillOrderTicket';
  type: 'action';
  unsanitizedApiName: 'fulfill-order-ticket';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillOrderTicket: fulfillOrderTicket = {
  apiName: 'fulfillOrderTicket',
  type: 'action',
  unsanitizedApiName: 'fulfill-order-ticket',
  osdkMetadata: $osdkMetadata,
};
