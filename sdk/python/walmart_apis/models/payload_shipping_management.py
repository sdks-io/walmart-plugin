from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .shipping_template import ShippingTemplate, ShippingTemplateDict


class PayloadShippingManagement(SdkBaseModel):
    """Page of shipping templates and a continuation token."""

    next_token: Optional[str] = Field(default=UNSET, alias="nextToken")
    """Token for retrieving the next page. Absent when there are no more pages."""

    items: Optional[list[ShippingTemplate]] = UNSET
    """Shipping templates returned for the current page."""


class PayloadShippingManagementDict(TypedDict):
    next_token: NotRequired[str]
    items: NotRequired[list[ShippingTemplateDict]]
