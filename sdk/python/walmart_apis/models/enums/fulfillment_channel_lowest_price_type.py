from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class FulfillmentChannelLowestPriceType(str, Enum):
    """Indicates whether the item is fulfilled by Walmart Fulfillment Services (WFS) or by the seller."""

    WFS = "WFS"
    SELLER = "SELLER"

    __str__ = str.__str__


FulfillmentChannelLowestPriceTypeOrStr: TypeAlias = Annotated[
    FulfillmentChannelLowestPriceType | str, open_enum_validator(FulfillmentChannelLowestPriceType)
]
