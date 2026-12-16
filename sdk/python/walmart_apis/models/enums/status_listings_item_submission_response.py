from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class StatusListingsItemSubmissionResponse(str, Enum):
    """Status of the submitted request."""

    ACCEPTED = "ACCEPTED"
    INVALID = "INVALID"

    __str__ = str.__str__


StatusListingsItemSubmissionResponseOrStr: TypeAlias = Annotated[
    StatusListingsItemSubmissionResponse | str, open_enum_validator(StatusListingsItemSubmissionResponse)
]
