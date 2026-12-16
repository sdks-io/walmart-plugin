from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .per_shipping_charge_request import PerShippingChargeRequest, PerShippingChargeRequestDict
from .region_request import RegionRequest, RegionRequestDict
from .tiered_shipping_charge_request import TieredShippingChargeRequest, TieredShippingChargeRequestDict


class ShippingConfigurationRequest(SdkBaseModel):
    regions: list[RegionRequest]
    address_types: list[str] = Field(alias="addressTypes")
    """Address types the configuration applies to. Known values today: STREET, PO_BOX, MILITARY."""

    transit_time: int = Field(alias="transitTime")
    """Expected transit time for the configuration, in days."""

    min_transit_time: Optional[int] = Field(default=UNSET, alias="minTransitTime")
    """Minimum transit time for the configuration, in days."""

    per_shipping_charge: Optional[PerShippingChargeRequest] = Field(default=UNSET, alias="perShippingCharge")
    tiered_shipping_charges: Optional[list[TieredShippingChargeRequest]] = Field(
        default=UNSET, alias="tieredShippingCharges"
    )
    """Tiered shipping charges, used with the TIERED_PRICING rate model."""


class ShippingConfigurationRequestDict(TypedDict):
    regions: list[RegionRequestDict]
    address_types: list[str]
    transit_time: int
    min_transit_time: NotRequired[int]
    per_shipping_charge: NotRequired[PerShippingChargeRequestDict]
    tiered_shipping_charges: NotRequired[list[TieredShippingChargeRequestDict]]
