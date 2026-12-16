from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class IncludedDatumSearchListingsItems(str, Enum):
    """Name of a listing detail to include in the response."""

    SUMMARIES = "summaries"
    ATTRIBUTES = "attributes"
    ISSUES = "issues"
    OFFERS = "offers"
    FULFILLMENT_AVAILABILITY = "fulfillmentAvailability"
    PROCUREMENT = "procurement"

    __str__ = str.__str__


IncludedDatumSearchListingsItemsOrStr: TypeAlias = Annotated[
    IncludedDatumSearchListingsItems | str, open_enum_validator(IncludedDatumSearchListingsItems)
]
