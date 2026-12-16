from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class FcDetails(SdkBaseModel):
    """Country the template applies to (international templates). Response only. The fulfillment center IDs that AFS
    also carries here are deliberately not exposed -- see the OPEN DISCUSSION note above ``ShippingTemplate``."""

    country_name: Optional[str] = Field(default=UNSET, alias="countryName")
    """Country name. Examples: India, China, HongKong."""

    iso_country_code: Optional[str] = Field(default=UNSET, alias="isoCountryCode")
    """ISO country code. Examples: IN, CN, HK, US."""


class FcDetailsDict(TypedDict):
    country_name: NotRequired[str]
    iso_country_code: NotRequired[str]
