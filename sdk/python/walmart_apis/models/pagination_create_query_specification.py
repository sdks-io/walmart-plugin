from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel


class PaginationCreateQuerySpecification(SdkBaseModel):
    size: Optional[int] = UNSET
    """Maximum number of results per document"""


class PaginationCreateQuerySpecificationDict(TypedDict):
    size: NotRequired[int]
