from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .shipping_method_request import ShippingMethodRequest, ShippingMethodRequestDict


class CreateShippingTemplateRequest(SdkBaseModel):
    name: str
    """Name of the shipping template."""

    type_: str = Field(alias="type")
    """Type of shipping template. Known values today: DEFAULT, CUSTOM, DELIVERR, PROMISE_OPTIMIZATION, SHIPBOB. Sellers
    cannot create a DEFAULT template (create returns 400): DEFAULT templates are system-created when the first
    fulfillment center of a country is created. Sellers can modify an existing DEFAULT template through the update
    operation."""

    rate_model_type: str = Field(alias="rateModelType")
    """Rate model used to calculate shipping charges. Known values today: PER_SHIPMENT_PRICING, TIERED_PRICING."""

    status: str
    """Status of the shipping template. Known values today: ACTIVE, INACTIVE."""

    shipping_type: Optional[str] = Field(default=UNSET, alias="shippingType")
    """Shipping type of the template. Known values today: INTERNATIONAL, or an empty string for a domestic template."""

    shipping_methods: list[ShippingMethodRequest] = Field(alias="shippingMethods")
    """Ship methods offered by this template."""


class CreateShippingTemplateRequestDict(TypedDict):
    name: str
    type_: str
    rate_model_type: str
    status: str
    shipping_type: NotRequired[str]
    shipping_methods: list[ShippingMethodRequestDict]
