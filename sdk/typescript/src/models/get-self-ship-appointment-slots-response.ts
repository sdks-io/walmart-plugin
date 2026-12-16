import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import {
  commonSelfShipAppointmentSlotsAvailabilityInternalSchema,
  commonSelfShipAppointmentSlotsAvailabilitySchema,
  type CommonSelfShipAppointmentSlotsAvailability,
} from "./common-self-ship-appointment-slots-availability.js";

/** The `getSelfShipAppointmentSlots` response. */
export type GetSelfShipAppointmentSlotsResponse = {
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /**
   * The self ship appointment time slots availability and an expiration date for which the slots
   * can be scheduled.
   */
  selfShipAppointmentSlotsAvailability: CommonSelfShipAppointmentSlotsAvailability;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getSelfShipAppointmentSlotsResponseProperties: s.Shape<GetSelfShipAppointmentSlotsResponse> = {
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
  selfShipAppointmentSlotsAvailability: commonSelfShipAppointmentSlotsAvailabilityInternalSchema,
};

export const getSelfShipAppointmentSlotsResponseInternalSchema: Schema<GetSelfShipAppointmentSlotsResponse> =
  s.object<GetSelfShipAppointmentSlotsResponse>(getSelfShipAppointmentSlotsResponseProperties, {
    additionalProperties: s.json(),
  });

export const getSelfShipAppointmentSlotsResponseSchema: Schema<GetSelfShipAppointmentSlotsResponse> =
  s.lazySchema(() =>
    s.object<GetSelfShipAppointmentSlotsResponse>(
      {
        ...getSelfShipAppointmentSlotsResponseProperties,
        pagination: s.optional(s.lazy(() => commonPaginationSchema)),
        selfShipAppointmentSlotsAvailability: commonSelfShipAppointmentSlotsAvailabilitySchema,
      },
      { additionalProperties: s.json() },
    ),
  );
