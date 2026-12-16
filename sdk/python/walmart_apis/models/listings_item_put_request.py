from __future__ import annotations

from typing import Any

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import SdkBaseModel
from .enums.requirements import Requirements, RequirementsOrStr


class ListingsItemPutRequest(SdkBaseModel):
    """The product type and attributes to use when creating or fully updating a listings item."""

    product_type: str = Field(alias="productType")
    """Walmart product type for the listing."""

    requirements: RequirementsOrStr = Requirements.LISTING
    """Type of listing information to submit."""

    attributes: dict[str, Any]
    """Product attributes for the listing, formatted according to the product type definition schema."""


class ListingsItemPutRequestDict(TypedDict):
    product_type: str
    requirements: NotRequired[RequirementsOrStr]
    attributes: dict[str, Any]
