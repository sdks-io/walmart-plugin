from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .per_shipping_charge import PerShippingCharge, PerShippingChargeDict
from .region import Region, RegionDict
from .tiered_shipping_charge import TieredShippingCharge, TieredShippingChargeDict


class ShippingConfiguration(SdkBaseModel):
    regions: Optional[list[Region]] = UNSET
    address_types: Optional[list[str]] = Field(default=UNSET, alias="addressTypes")
    """Address types the configuration applies to. Known values today: STREET, PO_BOX, MILITARY."""

    transit_time: Optional[int] = Field(default=UNSET, alias="transitTime")
    """Expected transit time for the configuration, in days."""

    per_shipping_charge: Optional[PerShippingCharge] = Field(default=UNSET, alias="perShippingCharge")
    tiered_shipping_charges: Optional[list[TieredShippingCharge]] = Field(default=UNSET, alias="tieredShippingCharges")
    """Tiered shipping charges, used with the TIERED_PRICING rate model."""


class ShippingConfigurationDict(TypedDict):
    regions: NotRequired[list[RegionDict]]
    address_types: NotRequired[list[str]]
    transit_time: NotRequired[int]
    per_shipping_charge: NotRequired[PerShippingChargeDict]
    tiered_shipping_charges: NotRequired[list[TieredShippingChargeDict]]
