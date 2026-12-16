from __future__ import annotations

from pydantic import Field
from typing_extensions import TypedDict

from ..core import SdkBaseModel
from .patch_operation import PatchOperation, PatchOperationDict


class ListingsItemPatchRequest(SdkBaseModel):
    """The product type and patch operations to use when partially updating a listings item."""

    product_type: str = Field(alias="productType")
    """Walmart product type for the listing."""

    patches: list[PatchOperation]
    """Patch operations to apply to the listing."""


class ListingsItemPatchRequestDict(TypedDict):
    product_type: str
    patches: list[PatchOperationDict]
