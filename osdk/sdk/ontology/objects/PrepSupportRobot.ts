import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CulinaryGovernor } from './CulinaryGovernor.js';
import type { CulinaryActor } from './CulinaryActor.js';
import type { FoodSafetyRecord } from './FoodSafetyRecord.js';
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

export namespace PrepSupportRobot {
  export type PropertyKeys =
    | 'actorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'firmwareVersion'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastCalibration'
    | 'model'
    | 'robotId'
    | 'updatedAt'
    | 'uptimeHours'
    | 'validationDigest';

  export interface Links {
    readonly actingRobot: $SingleLinkAccessor<CulinaryActor>;
    readonly governedRobots: CulinaryGovernor.ObjectSet;
    readonly safetyRecords: FoodSafetyRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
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
     *   display name: 'FirmwareVersion'
     */
    readonly firmwareVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibration'
     */
    readonly lastCalibration: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Model'
     */
    readonly model: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UptimeHours'
     */
    readonly uptimeHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PrepSupportRobot, PrepSupportRobot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrepSupportRobot.Props = keyof PrepSupportRobot.Props,
  > = $Osdk.Instance<PrepSupportRobot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrepSupportRobot.Props = keyof PrepSupportRobot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PrepSupportRobot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PrepSupportRobot';
  primaryKeyApiName: 'robotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PrepSupportRobot.ObjectSet;
    props: PrepSupportRobot.Props;
    linksType: PrepSupportRobot.Links;
    strictProps: PrepSupportRobot.StrictProps;
    requiredProps: 'robotId';
    apiName: 'PrepSupportRobot';
    description: 'Autonomous robot performing portioning, temperature monitoring, and cleanup under governor gating.';
    displayName: 'Prep-Support Robot';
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
      actingRobot: $ObjectMetadata.Link<CulinaryActor, false>;
      governedRobots: $ObjectMetadata.Link<CulinaryGovernor, true>;
      safetyRecords: $ObjectMetadata.Link<FoodSafetyRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'robotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FirmwareVersion'
       */
      firmwareVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibration'
       */
      lastCalibration: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Model'
       */
      model: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UptimeHours'
       */
      uptimeHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PrepSupportRobot';
    status: 'ACTIVE';
    titleProperty: 'robotId';
    type: 'object';
    visibility: undefined;
  };
}

export const PrepSupportRobot = {
  type: 'object',
  apiName: 'PrepSupportRobot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'robotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PrepSupportRobot',
  },
} satisfies PrepSupportRobot & { internalDoNotUseMetadata: { rid: string } } as PrepSupportRobot;
