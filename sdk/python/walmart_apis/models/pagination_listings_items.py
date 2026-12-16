from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class PaginationListingsItems(SdkBaseModel):
    """Pagination information for the search results."""

    next_token: Optional[str] = Field(default=UNSET, alias="nextToken")
    """Token for retrieving the next page of results. This field is absent on the last page."""

    previous_token: Optional[str] = Field(default=UNSET, alias="previousToken")
    """Token for retrieving the previous page of results. This field is absent on the first page."""


class PaginationListingsItemsDict(TypedDict):
    next_token: NotRequired[str]
    previous_token: NotRequired[str]
