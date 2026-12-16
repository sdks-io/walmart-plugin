from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .enums.status_listings_item_submission_response import StatusListingsItemSubmissionResponseOrStr
from .issue import Issue, IssueDict


class ListingsItemSubmissionResponse(SdkBaseModel):
    """Response returned after submitting a request to create, update, patch, or delete a listings item."""

    sku: str
    """Seller SKU associated with the submission."""

    status: StatusListingsItemSubmissionResponseOrStr
    """Status of the submitted request."""

    submission_id: Optional[str] = Field(default=UNSET, alias="submissionId")
    """Unique identifier for the submission request."""

    issues: Optional[list[Issue]] = UNSET
    """Issues associated with the submission."""


class ListingsItemSubmissionResponseDict(TypedDict):
    sku: str
    status: StatusListingsItemSubmissionResponseOrStr
    submission_id: NotRequired[str]
    issues: NotRequired[list[IssueDict]]
