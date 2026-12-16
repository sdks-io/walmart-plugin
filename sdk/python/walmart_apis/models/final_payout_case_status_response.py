from __future__ import annotations

from pydantic import Field
from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .enums.status_final_payout_case_status_response import StatusFinalPayoutCaseStatusResponseOrStr
from .money import Money, MoneyDict


class FinalPayoutCaseStatusResponse(SdkBaseModel):
    case_id: Optional[str] = Field(default=UNSET, alias="caseId")
    status: Optional[StatusFinalPayoutCaseStatusResponseOrStr] = UNSET
    amount: Optional[Money] = UNSET
    """Canonical monetary amount (string value + ISO 4217 currency code)."""


class FinalPayoutCaseStatusResponseDict(TypedDict):
    case_id: NotRequired[str]
    status: NotRequired[StatusFinalPayoutCaseStatusResponseOrStr]
    amount: NotRequired[MoneyDict]
