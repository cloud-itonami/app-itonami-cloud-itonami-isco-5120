import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcilePracticeLedger {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    fiscalPeriod: {
      displayName: 'FiscalPeriod';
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
    grossRevenue: {
      displayName: 'GrossRevenue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerId: {
      displayName: 'LedgerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderCount: {
      displayName: 'OrderCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    robotMaintenanceCost: {
      displayName: 'RobotMaintenanceCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ticketId: {
      displayName: 'TicketId';
      multiplicity: false;
      nullable: true;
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
   * Runs the reconciliation process for a fiscal period, matching order counts and revenue against the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalPeriod: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossRevenue: ActionParam.PrimitiveType<'double'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerId: ActionParam.PrimitiveType<'string'>;

    readonly orderCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly robotMaintenanceCost: ActionParam.PrimitiveType<'double'>;

    readonly ticketId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the reconciliation process for a fiscal period, matching order counts and revenue against the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcilePracticeLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcilePracticeLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the reconciliation process for a fiscal period, matching order counts and revenue against the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fiscalPeriod
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossRevenue
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"string">} ledgerId
 * @param {ActionParam.PrimitiveType<"integer">} [orderCount]
 * @param {ActionParam.PrimitiveType<"double">} robotMaintenanceCost
 * @param {ActionParam.PrimitiveType<"string">} [ticketId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcilePracticeLedger extends ActionDefinition<reconcilePracticeLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcilePracticeLedger';
    description: 'Runs the reconciliation process for a fiscal period, matching order counts and revenue against the audit ledger.';
    displayName: 'Reconcile Practice Ledger';
    modifiedEntities: {
      PracticeLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcilePracticeLedger.ParamsDefinition;
    rid: 'ri.action.reconcile-practice-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-practice-ledger';

    signatures: reconcilePracticeLedger.Signatures;
  };
  apiName: 'reconcilePracticeLedger';
  type: 'action';
  unsanitizedApiName: 'reconcile-practice-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcilePracticeLedger: reconcilePracticeLedger = {
  apiName: 'reconcilePracticeLedger',
  type: 'action',
  unsanitizedApiName: 'reconcile-practice-ledger',
  osdkMetadata: $osdkMetadata,
};
