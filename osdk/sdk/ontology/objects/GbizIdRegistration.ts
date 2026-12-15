import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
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

export namespace GbizIdRegistration {
  export type PropertyKeys =
    | 'applicationDate'
    | 'approvalDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'gBizIdLevel'
    | 'governanceStatus'
    | 'isRenewal'
    | 'registrationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registrations: OperatorEntity.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicationDate'
     */
    readonly applicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApprovalDate'
     */
    readonly approvalDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GBizIdLevel'
     */
    readonly gBizIdLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRenewal'
     */
    readonly isRenewal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationId'
     */
    readonly registrationId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<GbizIdRegistration, GbizIdRegistration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GbizIdRegistration.Props = keyof GbizIdRegistration.Props,
  > = $Osdk.Instance<GbizIdRegistration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GbizIdRegistration.Props = keyof GbizIdRegistration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GbizIdRegistration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GbizIdRegistration';
  primaryKeyApiName: 'registrationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GbizIdRegistration.ObjectSet;
    props: GbizIdRegistration.Props;
    linksType: GbizIdRegistration.Links;
    strictProps: GbizIdRegistration.StrictProps;
    requiredProps: 'registrationId';
    apiName: 'GbizIdRegistration';
    description: "A gBizID (行政サービス共通の法人・個人事業主向け認証) registration record tracking the operator's identity-verification journey.";
    displayName: 'gBizID Registration Record';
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
      registrations: $ObjectMetadata.Link<OperatorEntity, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registrationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicationDate'
       */
      applicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApprovalDate'
       */
      approvalDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GBizIdLevel'
       */
      gBizIdLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRenewal'
       */
      isRenewal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationId'
       */
      registrationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.GbizIdRegistration';
    status: 'ACTIVE';
    titleProperty: 'registrationId';
    type: 'object';
    visibility: undefined;
  };
}

export const GbizIdRegistration = {
  type: 'object',
  apiName: 'GbizIdRegistration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registrationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GbizIdRegistration',
  },
} satisfies GbizIdRegistration & { internalDoNotUseMetadata: { rid: string } } as GbizIdRegistration;
