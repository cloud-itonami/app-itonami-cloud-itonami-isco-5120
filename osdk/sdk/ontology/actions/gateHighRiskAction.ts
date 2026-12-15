import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gateHighRiskAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allergenSensitivity: {
      displayName: 'AllergenSensitivity';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    highRiskThreshold: {
      displayName: 'HighRiskThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isEnforcing: {
      displayName: 'IsEnforcing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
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
   * Requires human sign-off before the governor permits a :high or :safety-critical robot action such as open-flame operation or allergen cross-contact handling.
   */
  export interface Params {
    readonly allergenSensitivity: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly highRiskThreshold: ActionParam.PrimitiveType<'double'>;

    readonly isEnforcing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastPolicyUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Requires human sign-off before the governor permits a :high or :safety-critical robot action such as open-flame operation or allergen cross-contact handling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gateHighRiskAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gateHighRiskAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Requires human sign-off before the governor permits a :high or :safety-critical robot action such as open-flame operation or allergen cross-contact handling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allergenSensitivity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"double">} highRiskThreshold
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforcing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPolicyUpdate]
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gateHighRiskAction extends ActionDefinition<gateHighRiskAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gateHighRiskAction';
    description: 'Requires human sign-off before the governor permits a :high or :safety-critical robot action such as open-flame operation or allergen cross-contact handling.';
    displayName: 'Gate High-Risk Action';
    modifiedEntities: {
      CulinaryGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: gateHighRiskAction.ParamsDefinition;
    rid: 'ri.action.gate-high-risk-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gate-high-risk-action';

    signatures: gateHighRiskAction.Signatures;
  };
  apiName: 'gateHighRiskAction';
  type: 'action';
  unsanitizedApiName: 'gate-high-risk-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const gateHighRiskAction: gateHighRiskAction = {
  apiName: 'gateHighRiskAction',
  type: 'action',
  unsanitizedApiName: 'gate-high-risk-action',
  osdkMetadata: $osdkMetadata,
};
