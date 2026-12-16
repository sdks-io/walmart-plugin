from __future__ import annotations

from typing import Any

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .enums.op import OpOrStr


class PatchOperation(SdkBaseModel):
    """A change to apply to a listing attribute. Each operation specifies the attribute to change and the new value."""

    op: OpOrStr
    """Type of operation to perform on the attribute."""

    path: str
    """JSON Pointer path to the attribute to change. For example, ``/attributes/brand`` refers to the ``brand``
    attribute in the listing's attributes object."""

    value: Optional[list[dict[str, Any]]] = UNSET
    """Value to set for the attribute. This field is absent for ``delete`` operations."""


class PatchOperationDict(TypedDict):
    op: OpOrStr
    path: str
    value: NotRequired[list[dict[str, Any]]]
