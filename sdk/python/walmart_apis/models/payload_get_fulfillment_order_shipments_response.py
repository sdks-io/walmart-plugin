from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .fulfillment_shipment import FulfillmentShipment, FulfillmentShipmentDict


class PayloadGetFulfillmentOrderShipmentsResponse(SdkBaseModel):
    fulfillment_shipments: Optional[list[FulfillmentShipment]] = Field(default=UNSET, alias="fulfillmentShipments")


class PayloadGetFulfillmentOrderShipmentsResponseDict(TypedDict):
    fulfillment_shipments: NotRequired[list[FulfillmentShipmentDict]]
