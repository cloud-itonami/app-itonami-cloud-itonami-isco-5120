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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5120 under ADR-2608130100 and ADR-0093.",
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

export const objCulinaryActor = defineObject({
  apiName: "CulinaryActor",
  displayName: "Culinary Actor",
  pluralDisplayName: "Culinary Actors",
  description: "The human cook who proposes actions and owns the practice; the actor never dispatches hardware directly.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    displayName: str(),
    iscoCode: str(),
    practiceLicense: str(),
    activeSince: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrepSupportRobot = defineObject({
  apiName: "PrepSupportRobot",
  displayName: "Prep-Support Robot",
  pluralDisplayName: "Prep-Support Robots",
  description: "Autonomous robot performing portioning, temperature monitoring, and cleanup under governor gating.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    model: str(),
    firmwareVersion: str(),
    lastCalibration: ts(),
    uptimeHours: dbl(),
    isOperational: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCulinaryGovernor = defineObject({
  apiName: "CulinaryGovernor",
  displayName: "Culinary Governor",
  pluralDisplayName: "Culinary Governors",
  description: "Independent governance layer that gates robot actions; never dispatches hardware itself.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    policyVersion: str(),
    highRiskThreshold: dbl(),
    allergenSensitivity: dbl(),
    lastPolicyUpdate: ts(),
    isEnforcing: bool(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyRecord = defineObject({
  apiName: "FoodSafetyRecord",
  displayName: "Food Safety Record",
  pluralDisplayName: "Food Safety Records",
  description: "Immutable audit-ledger entry capturing temperature, allergen, and hygiene events.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    eventCategory: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isBreach: bool(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderTicket = defineObject({
  apiName: "OrderTicket",
  displayName: "Order Ticket",
  pluralDisplayName: "Order Tickets",
  description: "Customer order lifecycle record managed by the actor and fulfilled by robot-assisted prep.",
  primaryKeyPropertyApiName: "ticketId",
  titlePropertyApiName: "ticketId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ticketId: str(),
    customerName: str(),
    dishDescription: str(),
    allergenFlags: str(),
    placedAt: ts(),
    estimatedMinutes: int(),
    isFulfilled: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeLedger = defineObject({
  apiName: "PracticeLedger",
  displayName: "Practice Ledger",
  pluralDisplayName: "Practice Ledgers",
  description: "Financial and operational summary for the independent culinary business.",
  primaryKeyPropertyApiName: "ledgerId",
  titlePropertyApiName: "ledgerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerId: str(),
    fiscalPeriod: str(),
    grossRevenue: dbl(),
    robotMaintenanceCost: dbl(),
    orderCount: int(),
    isReconciled: bool(),
    ticketId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernedByGovernor = defineLink({
  apiName: "governedByGovernor",
  one: {
    object: objPrepSupportRobot,
    metadata: {
      apiName: "governedRobots",
      displayName: "governedRobots",
      pluralDisplayName: "governedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCulinaryGovernor,
    metadata: {
      apiName: "governingRobot",
      displayName: "governingRobot",
      pluralDisplayName: "governingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkProposesAction = defineLink({
  apiName: "proposesAction",
  one: {
    object: objCulinaryActor,
    metadata: {
      apiName: "proposedActions",
      displayName: "proposedActions",
      pluralDisplayName: "proposedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrepSupportRobot,
    metadata: {
      apiName: "actingRobot",
      displayName: "actingRobot",
      pluralDisplayName: "actingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkLoggedInRecord = defineLink({
  apiName: "loggedInRecord",
  one: {
    object: objPrepSupportRobot,
    metadata: {
      apiName: "safetyRecords",
      displayName: "safetyRecords",
      pluralDisplayName: "safetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyRecord,
    metadata: {
      apiName: "loggingRobot",
      displayName: "loggingRobot",
      pluralDisplayName: "loggingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkFulfillsOrder = defineLink({
  apiName: "fulfillsOrder",
  one: {
    object: objCulinaryActor,
    metadata: {
      apiName: "fulfilledOrders",
      displayName: "fulfilledOrders",
      pluralDisplayName: "fulfilledOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderTicket,
    metadata: {
      apiName: "fulfillingActor",
      displayName: "fulfillingActor",
      pluralDisplayName: "fulfillingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkSummarizedInLedger = defineLink({
  apiName: "summarizedInLedger",
  one: {
    object: objOrderTicket,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeLedger,
    metadata: {
      apiName: "summarizingLedger",
      displayName: "summarizingLedger",
      pluralDisplayName: "summarizingLedger",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ticketId",
});

export const actionGateHighRiskAction = defineCreateObjectAction({
  objectType: objCulinaryGovernor,
  apiName: "gate-high-risk-action",
  displayName: "Gate High-Risk Action",
  description: "Requires human sign-off before the governor permits a :high or :safety-critical robot action such as open-flame operation or allergen cross-contact handling.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    policyVersion: reqStr(),
    highRiskThreshold: reqDbl(),
    allergenSensitivity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogTemperatureEvent = defineCreateObjectAction({
  objectType: objFoodSafetyRecord,
  apiName: "log-temperature-event",
  displayName: "Log Temperature Event",
  description: "Appends a new temperature measurement to the food-safety audit ledger from the prep-support robot's telemetry stream.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    eventCategory: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillOrderTicket = defineCreateObjectAction({
  objectType: objOrderTicket,
  apiName: "fulfill-order-ticket",
  displayName: "Fulfill Order Ticket",
  description: "Marks an order ticket as fulfilled after the actor and robot have completed preparation and plating.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    customerName: reqStr(),
    dishDescription: reqStr(),
    allergenFlags: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibratePrepRobot = defineCreateObjectAction({
  objectType: objPrepSupportRobot,
  apiName: "calibrate-prep-robot",
  displayName: "Calibrate Prep Robot",
  description: "Triggers a sensor recalibration cycle on the prep-support robot and updates the lastCalibration timestamp.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    model: reqStr(),
    firmwareVersion: reqStr(),
    lastCalibration: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcilePracticeLedger = defineCreateObjectAction({
  objectType: objPracticeLedger,
  apiName: "reconcile-practice-ledger",
  displayName: "Reconcile Practice Ledger",
  description: "Runs the reconciliation process for a fiscal period, matching order counts and revenue against the audit ledger.",
  status: "active",
  parameterConfiguration: {
    ledgerId: reqStr(),
    fiscalPeriod: reqStr(),
    grossRevenue: reqDbl(),
    robotMaintenanceCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
