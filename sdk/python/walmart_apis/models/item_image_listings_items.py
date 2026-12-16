from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class ItemImageListingsItems(SdkBaseModel):
    """Image associated with the listing."""

    link: Optional[str] = UNSET
    """URL of the image."""

    height: Optional[int] = UNSET
    """Height of the image."""

    width: Optional[int] = UNSET
    """Width of the image."""


class ItemImageListingsItemsDict(TypedDict):
    link: NotRequired[str]
    height: NotRequired[int]
    width: NotRequired[int]
