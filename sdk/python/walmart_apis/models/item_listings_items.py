from __future__ import annotations

from typing import Any

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .fulfillment_availability import FulfillmentAvailability, FulfillmentAvailabilityDict
from .issue import Issue, IssueDict
from .item_offer_by_marketplace import ItemOfferByMarketplace, ItemOfferByMarketplaceDict
from .item_summary_by_marketplace import ItemSummaryByMarketplace, ItemSummaryByMarketplaceDict


class ItemListingsItems(SdkBaseModel):
    """Listing details for a seller SKU."""

    sku: str
    """Seller SKU that identifies the listing."""

    summaries: Optional[list[ItemSummaryByMarketplace]] = UNSET
    """Listing summaries for each marketplace."""

    attributes: Optional[dict[str, Any]] = UNSET
    """Item attributes for the listing, represented as key-value pairs."""

    issues: Optional[list[Issue]] = UNSET
    """Issues associated with the listing, such as validation errors or warnings."""

    offers: Optional[list[ItemOfferByMarketplace]] = UNSET
    """Listing offers for each marketplace."""

    fulfillment_availability: Optional[list[FulfillmentAvailability]] = Field(
        default=UNSET, alias="fulfillmentAvailability"
    )
    """Fulfillment availability information for the listing."""


class ItemListingsItemsDict(TypedDict):
    sku: str
    summaries: NotRequired[list[ItemSummaryByMarketplaceDict]]
    attributes: NotRequired[dict[str, Any]]
    issues: NotRequired[list[IssueDict]]
    offers: NotRequired[list[ItemOfferByMarketplaceDict]]
    fulfillment_availability: NotRequired[list[FulfillmentAvailabilityDict]]
