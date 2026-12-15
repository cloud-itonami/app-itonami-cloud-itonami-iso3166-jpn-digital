export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-digital" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.digitalagencyprocurementcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnDigi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Digital Agency GovTech Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Digital Agency (デジタル庁) government-cloud procurement compliance, gBizID registration, and Gov-Cloud/ISMAP service-catalog standards for independent operators entering the Japane" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/digital-agency-procurement-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementPhase": "phaseId",
  "ComplianceGovernor": "governorId",
  "ServiceCatalogEntry": "catalogEntryId",
  "GbizIdRegistration": "registrationId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-gbizid-application": {
    "objectType": "GbizIdRegistration",
    "primaryKey": "registrationId"
  },
  "evaluate-compliance-readiness": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "record-audit-ledger-event": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "flag-catalog-eligibility": {
    "objectType": "ServiceCatalogEntry",
    "primaryKey": "catalogEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
