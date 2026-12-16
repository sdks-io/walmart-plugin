from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .enums.fulfillment_channel_code import FulfillmentChannelCodeOrStr


class FulfillmentAvailability(SdkBaseModel):
    """Fulfillment availability information for a listing."""

    fulfillment_channel_code: Optional[FulfillmentChannelCodeOrStr] = Field(
        default=UNSET, alias="fulfillmentChannelCode"
    )
    """Fulfillment channel code for the listing."""

    quantity: Optional[int] = UNSET
    """Quantity of the listing available for fulfillment."""

    lead_time_to_deploy: Optional[str] = Field(default=UNSET, alias="leadTimeToDeploy")
    """Lead time to deploy, expressed as an ISO 8601 duration."""


class FulfillmentAvailabilityDict(TypedDict):
    fulfillment_channel_code: NotRequired[FulfillmentChannelCodeOrStr]
    quantity: NotRequired[int]
    lead_time_to_deploy: NotRequired[str]
