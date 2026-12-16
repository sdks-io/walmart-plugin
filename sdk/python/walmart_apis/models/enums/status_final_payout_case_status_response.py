from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class StatusFinalPayoutCaseStatusResponse(str, Enum):
    OPEN = "Open"
    UNDER_REVIEW = "UnderReview"
    RESOLVED = "Resolved"
    CLOSED = "Closed"

    __str__ = str.__str__


StatusFinalPayoutCaseStatusResponseOrStr: TypeAlias = Annotated[
    StatusFinalPayoutCaseStatusResponse | str, open_enum_validator(StatusFinalPayoutCaseStatusResponse)
]
