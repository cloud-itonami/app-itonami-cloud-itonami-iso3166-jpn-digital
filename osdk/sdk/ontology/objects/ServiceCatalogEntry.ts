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

export namespace ServiceCatalogEntry {
  export type PropertyKeys =
    | 'catalogEntryId'
    | 'catalogTier'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'publicationDate'
    | 'serviceName'
    | 'technicalBaselineLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly eligibleOperator: $SingleLinkAccessor<OperatorEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogEntryId'
     */
    readonly catalogEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CatalogTier'
     */
    readonly catalogTier: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceName'
     */
    readonly serviceName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TechnicalBaselineLevel'
     */
    readonly technicalBaselineLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ServiceCatalogEntry, ServiceCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceCatalogEntry.Props = keyof ServiceCatalogEntry.Props,
  > = $Osdk.Instance<ServiceCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceCatalogEntry.Props = keyof ServiceCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ServiceCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ServiceCatalogEntry';
  primaryKeyApiName: 'catalogEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ServiceCatalogEntry.ObjectSet;
    props: ServiceCatalogEntry.Props;
    linksType: ServiceCatalogEntry.Links;
    strictProps: ServiceCatalogEntry.StrictProps;
    requiredProps: 'catalogEntryId';
    apiName: 'ServiceCatalogEntry';
    description: 'A Gov-Cloud or ISMAP service-catalog entry that an operator may qualify for, representing a digital-government procurement opportunity.';
    displayName: 'Service Catalog Entry';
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
      eligibleOperator: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'catalogEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogEntryId'
       */
      catalogEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogTier'
       */
      catalogTier: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceName'
       */
      serviceName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TechnicalBaselineLevel'
       */
      technicalBaselineLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ServiceCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'catalogEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ServiceCatalogEntry = {
  type: 'object',
  apiName: 'ServiceCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'catalogEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ServiceCatalogEntry',
  },
} satisfies ServiceCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as ServiceCatalogEntry;
