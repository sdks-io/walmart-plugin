from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class ProgramGetItemEligibilityPreview(str, Enum):
    INBOUND = "INBOUND"
    COMMINGLING = "COMMINGLING"

    __str__ = str.__str__


ProgramGetItemEligibilityPreviewOrStr: TypeAlias = Annotated[
    ProgramGetItemEligibilityPreview | str, open_enum_validator(ProgramGetItemEligibilityPreview)
]
