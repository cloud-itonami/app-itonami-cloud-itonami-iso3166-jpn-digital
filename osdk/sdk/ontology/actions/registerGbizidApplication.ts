import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGbizidApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationDate: {
      displayName: 'ApplicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approvalDate: {
      displayName: 'ApprovalDate';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    gBizIdLevel: {
      displayName: 'GBizIdLevel';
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
    isRenewal: {
      displayName: 'IsRenewal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationId: {
      displayName: 'RegistrationId';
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
   * Initiates a new gBizID registration record for an operator, setting applicationDate and initial status.
   */
  export interface Params {
    readonly applicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly approvalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly gBizIdLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenewal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new gBizID registration record for an operator, setting applicationDate and initial status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGbizidApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGbizidApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new gBizID registration record for an operator, setting applicationDate and initial status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} applicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} approvalDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} gBizIdLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewal]
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGbizidApplication extends ActionDefinition<registerGbizidApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGbizidApplication';
    description: 'Initiates a new gBizID registration record for an operator, setting applicationDate and initial status.';
    displayName: 'Register gBizID Application';
    modifiedEntities: {
      GbizIdRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGbizidApplication.ParamsDefinition;
    rid: 'ri.action.register-gbizid-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-gbizid-application';

    signatures: registerGbizidApplication.Signatures;
  };
  apiName: 'registerGbizidApplication';
  type: 'action';
  unsanitizedApiName: 'register-gbizid-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGbizidApplication: registerGbizidApplication = {
  apiName: 'registerGbizidApplication',
  type: 'action',
  unsanitizedApiName: 'register-gbizid-application',
  osdkMetadata: $osdkMetadata,
};
