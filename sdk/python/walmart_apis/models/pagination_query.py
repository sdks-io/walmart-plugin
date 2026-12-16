from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class PaginationQuery(SdkBaseModel):
    next_token: Optional[str] = Field(default=UNSET, alias="nextToken")


class PaginationQueryDict(TypedDict):
    next_token: NotRequired[str]
