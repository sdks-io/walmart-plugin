from __future__ import annotations

from typing_extensions import NotRequired, TypedDict

from ..core import UNSET, Optional, SdkBaseModel
from .payload_get_shipment_documents_response import (
    PayloadGetShipmentDocumentsResponse,
    PayloadGetShipmentDocumentsResponseDict,
)


class GetShipmentDocumentsResponse(SdkBaseModel):
    payload: Optional[PayloadGetShipmentDocumentsResponse] = UNSET


class GetShipmentDocumentsResponseDict(TypedDict):
    payload: NotRequired[PayloadGetShipmentDocumentsResponseDict]
