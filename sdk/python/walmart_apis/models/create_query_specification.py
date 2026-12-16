from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .pagination_create_query_specification import (
    PaginationCreateQuerySpecification,
    PaginationCreateQuerySpecificationDict,
)


class CreateQuerySpecification(SdkBaseModel):
    query: str
    """Structured query string. Format is not yet finalized pending ADR: GraphQL vs Walmart-native query DSL (Pod 4)."""

    pagination: Optional[PaginationCreateQuerySpecification] = UNSET


class CreateQuerySpecificationDict(TypedDict):
    query: str
    pagination: NotRequired[PaginationCreateQuerySpecificationDict]
