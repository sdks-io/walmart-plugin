import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonOperationProblemInternalSchema,
  commonOperationProblemSchema,
  type CommonOperationProblem,
} from "./common-operation-problem.js";
import { commonOperationStatusSchema, type CommonOperationStatus } from "./common-operation-status.js";

/** GetInboundOperationStatus response. */
export type CommonInboundOperationStatus = {
  /** The name of the operation in the asynchronous API call. */
  operation: string;
  /** The operation ID returned by the asynchronous API call. */
  operationId: string;
  /** The problems in the processing of the asynchronous operation. */
  operationProblems: CommonOperationProblem[];
  /** The status of an operation. */
  operationStatus: CommonOperationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonInboundOperationStatusProperties: s.Shape<CommonInboundOperationStatus> = {
  operation: s.string(),
  operationId: s.string(),
  operationProblems: s.array(s.lazy(() => commonOperationProblemInternalSchema)),
  operationStatus: commonOperationStatusSchema,
};

export const commonInboundOperationStatusInternalSchema: Schema<CommonInboundOperationStatus> =
  s.object<CommonInboundOperationStatus>(commonInboundOperationStatusProperties, {
    additionalProperties: s.json(),
  });

export const commonInboundOperationStatusSchema: Schema<CommonInboundOperationStatus> = s.lazySchema(() =>
  s.object<CommonInboundOperationStatus>(
    {
      ...commonInboundOperationStatusProperties,
      operation: s.string().check(s.minLength(1), s.maxLength(1024)),
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      operationProblems: s.array(s.lazy(() => commonOperationProblemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
