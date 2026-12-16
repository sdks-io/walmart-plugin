from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class StatusPayoutStatusResponse(str, Enum):
    PENDING = "Pending"
    PROCESSING = "Processing"
    COMPLETED = "Completed"
    FAILED = "Failed"
    ON_HOLD = "OnHold"

    __str__ = str.__str__


StatusPayoutStatusResponseOrStr: TypeAlias = Annotated[
    StatusPayoutStatusResponse | str, open_enum_validator(StatusPayoutStatusResponse)
]
