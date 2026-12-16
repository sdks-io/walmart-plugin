from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .item_listings_items import ItemListingsItems, ItemListingsItemsDict
from .pagination_listings_items import PaginationListingsItems, PaginationListingsItemsDict


class ItemSearchResultsListingsItems(SdkBaseModel):
    """Listings items that match the search criteria."""

    number_of_results: int = Field(alias="numberOfResults")
    """Total number of listings items that match the search criteria."""

    pagination: Optional[PaginationListingsItems] = UNSET
    """Pagination information for the search results."""

    items: list[ItemListingsItems]
    """Listings items that match the search criteria."""


class ItemSearchResultsListingsItemsDict(TypedDict):
    number_of_results: int
    pagination: NotRequired[PaginationListingsItemsDict]
    items: list[ItemListingsItemsDict]
