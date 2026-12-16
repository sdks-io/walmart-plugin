from __future__ import annotations

from dataclasses import dataclass
from typing import Final, TypeAlias

from ..core import ErrorMapper, RawError, decode_json
from ..models.error_list_shipping_management import ErrorListShippingManagement

ListShippingTemplatesErrorBody: TypeAlias = ErrorListShippingManagement | RawError


@dataclass(frozen=True, slots=True)
class _ListShippingTemplatesError:
    def map(self, status_code: int, content: bytes) -> ListShippingTemplatesErrorBody:
        match status_code:
            case 400 | 401 | 403 | 429 | 500:
                return decode_json[ErrorListShippingManagement](content)
            case _:
                return RawError(status_code, content)


list_shipping_templates_error_mapper: Final[ErrorMapper[ListShippingTemplatesErrorBody]] = _ListShippingTemplatesError()
