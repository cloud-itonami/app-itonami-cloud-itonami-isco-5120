import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PrepSupportRobot } from './PrepSupportRobot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CulinaryGovernor {
  export type PropertyKeys =
    | 'allergenSensitivity'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'highRiskThreshold'
    | 'isEnforcing'
    | 'lastPolicyUpdate'
    | 'policyVersion'
    | 'robotId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingRobot: $SingleLinkAccessor<PrepSupportRobot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllergenSensitivity'
     */
    readonly allergenSensitivity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HighRiskThreshold'
     */
    readonly highRiskThreshold: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEnforcing'
     */
    readonly isEnforcing: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastPolicyUpdate'
     */
    readonly lastPolicyUpdate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyVersion'
     */
    readonly policyVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CulinaryGovernor, CulinaryGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CulinaryGovernor.Props = keyof CulinaryGovernor.Props,
  > = $Osdk.Instance<CulinaryGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CulinaryGovernor.Props = keyof CulinaryGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CulinaryGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CulinaryGovernor';
  primaryKeyApiName: 'governorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CulinaryGovernor.ObjectSet;
    props: CulinaryGovernor.Props;
    linksType: CulinaryGovernor.Links;
    strictProps: CulinaryGovernor.StrictProps;
    requiredProps: 'governorId';
    apiName: 'CulinaryGovernor';
    description: 'Independent governance layer that gates robot actions; never dispatches hardware itself.';
    displayName: 'Culinary Governor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governingRobot: $ObjectMetadata.Link<PrepSupportRobot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllergenSensitivity'
       */
      allergenSensitivity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HighRiskThreshold'
       */
      highRiskThreshold: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEnforcing'
       */
      isEnforcing: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastPolicyUpdate'
       */
      lastPolicyUpdate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyVersion'
       */
      policyVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CulinaryGovernor';
    status: 'ACTIVE';
    titleProperty: 'governorId';
    type: 'object';
    visibility: undefined;
  };
}

export const CulinaryGovernor = {
  type: 'object',
  apiName: 'CulinaryGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CulinaryGovernor',
  },
} satisfies CulinaryGovernor & { internalDoNotUseMetadata: { rid: string } } as CulinaryGovernor;
