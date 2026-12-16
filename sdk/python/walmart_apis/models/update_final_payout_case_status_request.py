from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .enums.status_update_final_payout_case_status_request import StatusUpdateFinalPayoutCaseStatusRequestOrStr


class UpdateFinalPayoutCaseStatusRequest(SdkBaseModel):
    status: StatusUpdateFinalPayoutCaseStatusRequestOrStr
    notes: Optional[str] = UNSET


class UpdateFinalPayoutCaseStatusRequestDict(TypedDict):
    status: StatusUpdateFinalPayoutCaseStatusRequestOrStr
    notes: NotRequired[str]
