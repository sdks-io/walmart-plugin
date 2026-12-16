from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class VerificationStatusUpdateVerificationStatusResponse(str, Enum):
    """Result of the buyer identity or age verification."""

    APPROVED = "APPROVED"
    REJECTED = "REJECTED"

    __str__ = str.__str__


VerificationStatusUpdateVerificationStatusResponseOrStr: TypeAlias = Annotated[
    VerificationStatusUpdateVerificationStatusResponse | str,
    open_enum_validator(VerificationStatusUpdateVerificationStatusResponse),
]
