from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class FulfillmentTypeGetOrders(str, Enum):
    SELLER_FULFILLED = "SellerFulfilled"
    WFS = "WFS"

    __str__ = str.__str__


FulfillmentTypeGetOrdersOrStr: TypeAlias = Annotated[
    FulfillmentTypeGetOrders | str, open_enum_validator(FulfillmentTypeGetOrders)
]
