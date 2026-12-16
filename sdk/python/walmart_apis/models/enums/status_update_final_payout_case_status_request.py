from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class StatusUpdateFinalPayoutCaseStatusRequest(str, Enum):
    RESOLVED = "Resolved"
    CLOSED = "Closed"

    __str__ = str.__str__


StatusUpdateFinalPayoutCaseStatusRequestOrStr: TypeAlias = Annotated[
    StatusUpdateFinalPayoutCaseStatusRequest | str, open_enum_validator(StatusUpdateFinalPayoutCaseStatusRequest)
]
