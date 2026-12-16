from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .fc_details import FcDetails, FcDetailsDict
from .shipping_method import ShippingMethod, ShippingMethodDict


class ShippingTemplate(SdkBaseModel):
    shipping_template_id: Optional[str] = Field(default=UNSET, alias="shippingTemplateId")
    """Unique identifier of the shipping template."""

    name: Optional[str] = UNSET
    """Name of the shipping template."""

    type_: Optional[str] = Field(default=UNSET, alias="type")
    """Type of shipping template. Known values today: DEFAULT, CUSTOM, DELIVERR, PROMISE_OPTIMIZATION, SHIPBOB."""

    rate_model_type: Optional[str] = Field(default=UNSET, alias="rateModelType")
    """Rate model used to calculate shipping charges. Known values today: PER_SHIPMENT_PRICING, TIERED_PRICING."""

    status: Optional[str] = UNSET
    """Status of the shipping template. Known values today: ACTIVE, INACTIVE."""

    shipping_type: Optional[str] = Field(default=UNSET, alias="shippingType")
    """Shipping type of the template. Known values today: INTERNATIONAL, or an empty string for a domestic template."""

    fc_details: Optional[FcDetails] = Field(default=UNSET, alias="fcDetails")
    """Country the template applies to (international templates). Response only. The fulfillment center IDs that AFS
    also carries here are deliberately not exposed -- see the OPEN DISCUSSION note above ``ShippingTemplate``."""

    shipping_methods: Optional[list[ShippingMethod]] = Field(default=UNSET, alias="shippingMethods")
    created_by: Optional[str] = Field(default=UNSET, alias="createdBy")
    """User that created the template."""

    modified_by: Optional[str] = Field(default=UNSET, alias="modifiedBy")
    """User that last modified the template."""


class ShippingTemplateDict(TypedDict):
    shipping_template_id: NotRequired[str]
    name: NotRequired[str]
    type_: NotRequired[str]
    rate_model_type: NotRequired[str]
    status: NotRequired[str]
    shipping_type: NotRequired[str]
    fc_details: NotRequired[FcDetailsDict]
    shipping_methods: NotRequired[list[ShippingMethodDict]]
    created_by: NotRequired[str]
    modified_by: NotRequired[str]
