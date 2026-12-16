from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .enums.severity import SeverityOrStr


class Issue(SdkBaseModel):
    """Issue associated with a listing or listing submission."""

    code: str
    """Code that identifies the issue."""

    message: str
    """Description of the issue."""

    severity: SeverityOrStr
    """Severity level of the issue."""

    attribute_names: Optional[list[str]] = Field(default=UNSET, alias="attributeNames")
    """Names of the attributes associated with the issue."""


class IssueDict(TypedDict):
    code: str
    message: str
    severity: SeverityOrStr
    attribute_names: NotRequired[list[str]]
