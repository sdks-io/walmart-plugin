from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, RFC3339DateTime, SdkBaseModel
from .enums.condition_type import ConditionTypeOrStr
from .enums.status import StatusOrStr
from .item_image_listings_items import ItemImageListingsItems, ItemImageListingsItemsDict


class ItemSummaryByMarketplace(SdkBaseModel):
    """Listing summary for a specific marketplace."""

    marketplace_id: Optional[str] = Field(default=UNSET, alias="marketplaceId")
    walmart_item_id: Optional[str] = Field(default=UNSET, alias="walmartItemId")
    """Walmart item identifier."""

    product_type: Optional[str] = Field(default=UNSET, alias="productType")
    """Walmart product type."""

    condition_type: Optional[ConditionTypeOrStr] = Field(default=UNSET, alias="conditionType")
    """Condition of the item."""

    status: Optional[StatusOrStr] = UNSET
    """Status of the listing."""

    item_name: Optional[str] = Field(default=UNSET, alias="itemName")
    """Name of the item."""

    created_date: Optional[RFC3339DateTime] = Field(default=UNSET, alias="createdDate")
    """Date and time when the listing was created."""

    last_updated_date: Optional[RFC3339DateTime] = Field(default=UNSET, alias="lastUpdatedDate")
    """Date and time when the listing was last updated."""

    main_image: Optional[ItemImageListingsItems] = Field(default=UNSET, alias="mainImage")
    """Image associated with the listing."""


class ItemSummaryByMarketplaceDict(TypedDict):
    marketplace_id: NotRequired[str]
    walmart_item_id: NotRequired[str]
    product_type: NotRequired[str]
    condition_type: NotRequired[ConditionTypeOrStr]
    status: NotRequired[StatusOrStr]
    item_name: NotRequired[str]
    created_date: NotRequired[RFC3339DateTime]
    last_updated_date: NotRequired[RFC3339DateTime]
    main_image: NotRequired[ItemImageListingsItemsDict]
