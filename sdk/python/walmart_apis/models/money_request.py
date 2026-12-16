from __future__ import annotations

from pydantic import Field
from typing_extensions import TypedDict

from ..core import SdkBaseModel


class MoneyRequest(SdkBaseModel):
    """Monetary amount on a request (string value + ISO currency code)."""

    amount: str
    """Monetary amount as a string to preserve precision."""

    currency_code: str = Field(alias="currencyCode")
    """ISO 4217 currency code."""


class MoneyRequestDict(TypedDict):
    amount: str
    currency_code: str
