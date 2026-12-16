from enum import Enum
from typing import Annotated, TypeAlias

from ...core import open_enum_validator


class Op(str, Enum):
    """Type of operation to perform on the attribute."""

    ADD = "add"
    REPLACE = "replace"
    DELETE = "delete"

    __str__ = str.__str__


OpOrStr: TypeAlias = Annotated[Op | str, open_enum_validator(Op)]
