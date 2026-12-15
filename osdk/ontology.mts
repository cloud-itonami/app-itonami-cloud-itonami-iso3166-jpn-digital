import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-digital under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated operator (typically one using cloud-itonami-iso3166-jpn for general Japan market entry) seeking Digital Agency government-cloud procurement compliance navig",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    corporateNumber: str(),
    registrationDate: ts(),
    gBizIdStatus: str(),
    hasGovCloudAccess: bool(),
    governorId: str(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the Digital Agency government-cloud procurement lifecycle, modeled from the phase.cljk state machine.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    estimatedDurationDays: int(),
    isBlocking: bool(),
    lastTransitionTimestamp: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "An independent Digital Procurement Compliance Governor instance that evaluates operator readiness against Digital Agency standards, modeled from governor.cljk.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorVersion: str(),
    evaluationScore: dbl(),
    lastEvaluationTimestamp: ts(),
    isAutomated: bool(),
    auditLedgerEnabled: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceCatalogEntry = defineObject({
  apiName: "ServiceCatalogEntry",
  displayName: "Service Catalog Entry",
  pluralDisplayName: "Service Catalog Entrys",
  description: "A Gov-Cloud or ISMAP service-catalog entry that an operator may qualify for, representing a digital-government procurement opportunity.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    serviceName: str(),
    catalogTier: str(),
    technicalBaselineLevel: int(),
    publicationDate: ts(),
    isActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGbizIdRegistration = defineObject({
  apiName: "GbizIdRegistration",
  displayName: "gBizID Registration Record",
  pluralDisplayName: "gBizID Registration Records",
  description: "A gBizID (行政サービス共通の法人・個人事業主向け認証) registration record tracking the operator's identity-verification journey.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    gBizIdLevel: str(),
    applicationDate: ts(),
    approvalDate: ts(),
    expiryDate: ts(),
    isRenewal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit-ledger record capturing a compliance event, decision, or state transition for traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorIdentifier: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorProcurementPhases = defineLink({
  apiName: "operatorProcurementPhases",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementPhases",
      displayName: "procurementPhases",
      pluralDisplayName: "procurementPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEvaluatesOperator = defineLink({
  apiName: "governorEvaluatesOperator",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "evaluatedOperators",
      displayName: "evaluatedOperators",
      pluralDisplayName: "evaluatedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "evaluatingGovernor",
      displayName: "evaluatingGovernor",
      pluralDisplayName: "evaluatingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkOperatorCatalogEligibility = defineLink({
  apiName: "operatorCatalogEligibility",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "eligibleCatalogEntries",
      displayName: "eligibleCatalogEntries",
      pluralDisplayName: "eligibleCatalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceCatalogEntry,
    metadata: {
      apiName: "eligibleOperator",
      displayName: "eligibleOperator",
      pluralDisplayName: "eligibleOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGBizIdRegistrationForOperator = defineLink({
  apiName: "gBizIdRegistrationForOperator",
  one: {
    object: objGbizIdRegistration,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "registeredOperator",
      displayName: "registeredOperator",
      pluralDisplayName: "registeredOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkAuditLedgerRecordsGovernor = defineLink({
  apiName: "auditLedgerRecordsGovernor",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "recordedGovernor",
      displayName: "recordedGovernor",
      pluralDisplayName: "recordedGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionRegisterGbizidApplication = defineCreateObjectAction({
  objectType: objGbizIdRegistration,
  apiName: "register-gbizid-application",
  displayName: "Register gBizID Application",
  description: "Initiates a new gBizID registration record for an operator, setting applicationDate and initial status.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    gBizIdLevel: reqStr(),
    applicationDate: reqTs(),
    approvalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceReadiness = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "evaluate-compliance-readiness",
  displayName: "Evaluate Compliance Readiness",
  description: "Triggers a full compliance evaluation run against the governor's ruleset, updating evaluationScore and lastEvaluationTimestamp.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorVersion: reqStr(),
    evaluationScore: reqDbl(),
    lastEvaluationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions an operator's procurement lifecycle to the next phase, updating sequenceOrder and lastTransitionTimestamp.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEvent = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-event",
  displayName: "Record Audit Ledger Event",
  description: "Appends an immutable audit-ledger entry capturing a compliance event for traceability and public-spend transparency.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCatalogEligibility = defineCreateObjectAction({
  objectType: objServiceCatalogEntry,
  apiName: "flag-catalog-eligibility",
  displayName: "Flag Catalog Eligibility",
  description: "Marks a service-catalog entry as eligible for a specific operator based on technical baseline and gBizID level alignment.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    serviceName: reqStr(),
    catalogTier: reqStr(),
    technicalBaselineLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
