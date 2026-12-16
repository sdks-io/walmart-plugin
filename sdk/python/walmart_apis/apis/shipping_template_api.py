from __future__ import annotations

from uuid import UUID, uuid4

from ..auth import AsyncAuthSchemes, AuthSchemes
from ..core import (
    ApiResult,
    AsyncRawClient,
    AsyncRequestOptionsOrDict,
    RawClient,
    RequestOptionsOrDict,
    SecuredRawResponse,
    async_empty_response,
    async_json_decoder,
    empty_response,
    for_scopes,
    json_body,
    json_decoder,
    param,
    unwrap,
)
from ..errors.create_shipping_template_error import (
    CreateShippingTemplateErrorBody,
    create_shipping_template_error_mapper,
)
from ..errors.delete_shipping_template_error import (
    DeleteShippingTemplateErrorBody,
    delete_shipping_template_error_mapper,
)
from ..errors.get_shipping_template_by_id_error import (
    GetShippingTemplateByIdErrorBody,
    get_shipping_template_by_id_error_mapper,
)
from ..errors.list_shipping_templates_error import ListShippingTemplatesErrorBody, list_shipping_templates_error_mapper
from ..errors.update_shipping_template_error import (
    UpdateShippingTemplateErrorBody,
    update_shipping_template_error_mapper,
)
from ..models.create_shipping_template_request import CreateShippingTemplateRequest, CreateShippingTemplateRequestDict
from ..models.list_shipping_templates_response import ListShippingTemplatesResponse
from ..models.shipping_template import ShippingTemplate
from ..server.server import Server


class ShippingTemplateApi:
    def __init__(self, client: RawClient, server: Server, auth: AuthSchemes) -> None:
        self._with_raw_response = ShippingTemplateApiWithRawResponse(client, server, auth)

    def create_shipping_template(
        self,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ShippingTemplate:
        """Creates a new shipping template for the seller and returns the created template, including its generated
        ``shippingTemplateId``. ``type: DEFAULT`` is rejected with 400 -- DEFAULT templates are system-created, not
        seller-created.

        Args:
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template created successfully

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Too Many Requests — rate limit exceeded. Internal Server Error
                ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(self._with_raw_response.create_shipping_template(body, request_options=request_options))

    def delete_shipping_template(
        self, shipping_template_id: str, *, request_options: RequestOptionsOrDict | None = None
    ) -> None:
        """Deletes the shipping template identified by ``shipping-template-id``. Returns 204 on success with no body.
        AFS echoes the deleted ``id``; the facade drops it. On error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to delete.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template deleted successfully (no content)

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Not Found Too Many Requests — rate limit exceeded. Internal
                Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            self._with_raw_response.delete_shipping_template(shipping_template_id, request_options=request_options)
        )

    def get_shipping_template_by_id(
        self, shipping_template_id: str, *, request_options: RequestOptionsOrDict | None = None
    ) -> ShippingTemplate:
        """Returns the shipping template identified by ``shipping-template-id``.

        Args:
            shipping_template_id: The unique identifier of the shipping template.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template returned successfully

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Not Found Too Many Requests — rate limit exceeded. Internal
                Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            self._with_raw_response.get_shipping_template_by_id(shipping_template_id, request_options=request_options)
        )

    def list_shipping_templates(
        self,
        *,
        page_size: int | None = 100,
        next_token: str | None = None,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ListShippingTemplatesResponse:
        """Returns the shipping templates registered to the seller, one page at a time (V3 parity:
        ``getAllShippingTemplates``).

        Results use cursor pagination. Pass ``payload.nextToken`` from a response as the ``nextToken`` query parameter
        on the next request to fetch the following page. When ``payload.nextToken`` is absent, there are no more pages.
        Tokens are opaque to clients.

        Args:
            page_size: Maximum number of shipping templates to return per page.
            next_token: Pagination token returned in ``payload.nextToken`` from the previous response. Use it to
                retrieve the next page of shipping templates.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping templates returned successfully

        Raises:
            ApiError: Bad Request. Returned for an invalid request, including a ``pageSize`` outside the allowed range
                or an invalid or expired ``nextToken``. Unauthorized — authentication failed or token missing/expired.
                Forbidden — the caller is not permitted to access this resource. Too Many Requests — rate limit
                exceeded. Internal Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            self._with_raw_response.list_shipping_templates(
                page_size=page_size, next_token=next_token, request_options=request_options
            ),
        )

    def update_shipping_template(
        self,
        shipping_template_id: str,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: RequestOptionsOrDict | None = None,
    ) -> None:
        """Updates the shipping template identified by ``shipping-template-id``. Unlike create, this also accepts a
        DEFAULT template: sellers may modify a system-created DEFAULT template. The request body replaces the template:
        send the complete template, including every ship method and configuration to keep. The template ID is taken from
        the path; AFS carries it in the mutation input, and the facade sets it. Returns 204 on success with no body. On
        error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to update.
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template updated successfully (no content)

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Not Found Too Many Requests — rate limit exceeded. Internal
                Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            self._with_raw_response.update_shipping_template(
                shipping_template_id, body, request_options=request_options
            ),
        )

    @property
    def with_raw_response(self) -> ShippingTemplateApiWithRawResponse:
        return self._with_raw_response


class AsyncShippingTemplateApi:
    def __init__(self, client: AsyncRawClient, server: Server, auth: AsyncAuthSchemes) -> None:
        self._with_raw_response = AsyncShippingTemplateApiWithRawResponse(client, server, auth)

    async def create_shipping_template(
        self,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ShippingTemplate:
        """Creates a new shipping template for the seller and returns the created template, including its generated
        ``shippingTemplateId``. ``type: DEFAULT`` is rejected with 400 -- DEFAULT templates are system-created, not
        seller-created.

        Args:
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template created successfully

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Too Many Requests — rate limit exceeded. Internal Server Error
                ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(await self._with_raw_response.create_shipping_template(body, request_options=request_options))

    async def delete_shipping_template(
        self, shipping_template_id: str, *, request_options: AsyncRequestOptionsOrDict | None = None
    ) -> None:
        """Deletes the shipping template identified by ``shipping-template-id``. Returns 204 on success with no body.
        AFS echoes the deleted ``id``; the facade drops it. On error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to delete.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template deleted successfully (no content)

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Not Found Too Many Requests — rate limit exceeded. Internal
                Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            await self._with_raw_response.delete_shipping_template(
                shipping_template_id, request_options=request_options
            ),
        )

    async def get_shipping_template_by_id(
        self, shipping_template_id: str, *, request_options: AsyncRequestOptionsOrDict | None = None
    ) -> ShippingTemplate:
        """Returns the shipping template identified by ``shipping-template-id``.

        Args:
            shipping_template_id: The unique identifier of the shipping template.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template returned successfully

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Not Found Too Many Requests — rate limit exceeded. Internal
                Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            await self._with_raw_response.get_shipping_template_by_id(
                shipping_template_id, request_options=request_options
            ),
        )

    async def list_shipping_templates(
        self,
        *,
        page_size: int | None = 100,
        next_token: str | None = None,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ListShippingTemplatesResponse:
        """Returns the shipping templates registered to the seller, one page at a time (V3 parity:
        ``getAllShippingTemplates``).

        Results use cursor pagination. Pass ``payload.nextToken`` from a response as the ``nextToken`` query parameter
        on the next request to fetch the following page. When ``payload.nextToken`` is absent, there are no more pages.
        Tokens are opaque to clients.

        Args:
            page_size: Maximum number of shipping templates to return per page.
            next_token: Pagination token returned in ``payload.nextToken`` from the previous response. Use it to
                retrieve the next page of shipping templates.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping templates returned successfully

        Raises:
            ApiError: Bad Request. Returned for an invalid request, including a ``pageSize`` outside the allowed range
                or an invalid or expired ``nextToken``. Unauthorized — authentication failed or token missing/expired.
                Forbidden — the caller is not permitted to access this resource. Too Many Requests — rate limit
                exceeded. Internal Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            await self._with_raw_response.list_shipping_templates(
                page_size=page_size, next_token=next_token, request_options=request_options
            ),
        )

    async def update_shipping_template(
        self,
        shipping_template_id: str,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> None:
        """Updates the shipping template identified by ``shipping-template-id``. Unlike create, this also accepts a
        DEFAULT template: sellers may modify a system-created DEFAULT template. The request body replaces the template:
        send the complete template, including every ship method and configuration to keep. The template ID is taken from
        the path; AFS carries it in the mutation input, and the facade sets it. Returns 204 on success with no body. On
        error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to update.
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Shipping template updated successfully (no content)

        Raises:
            ApiError: Bad Request Unauthorized — authentication failed or token missing/expired. Forbidden — the caller
                is not permitted to access this resource. Not Found Too Many Requests — rate limit exceeded. Internal
                Server Error ``error`` is ``ErrorListShippingManagement | RawError``."""
        return unwrap(
            await self._with_raw_response.update_shipping_template(
                shipping_template_id, body, request_options=request_options
            ),
        )

    @property
    def with_raw_response(self) -> AsyncShippingTemplateApiWithRawResponse:
        return self._with_raw_response


class ShippingTemplateApiWithRawResponse(SecuredRawResponse[RawClient, Server, AuthSchemes]):
    def create_shipping_template(
        self,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[ShippingTemplate, CreateShippingTemplateErrorBody]:
        """Creates a new shipping template for the seller and returns the created template, including its generated
        ``shippingTemplateId``. ``type: DEFAULT`` is rejected with 400 -- DEFAULT templates are system-created, not
        seller-created.

        Args:
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="POST",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates"
            ),
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[CreateShippingTemplateRequest | CreateShippingTemplateRequestDict](body),
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:write"),
            decoder=json_decoder[ShippingTemplate],
            error_mapper=create_shipping_template_error_mapper,
            request_options=request_options,
        )

    def delete_shipping_template(
        self, shipping_template_id: str, *, request_options: RequestOptionsOrDict | None = None
    ) -> ApiResult[None, DeleteShippingTemplateErrorBody]:
        """Deletes the shipping template identified by ``shipping-template-id``. Returns 204 on success with no body.
        AFS echoes the deleted ``id``; the facade drops it. On error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to delete.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="DELETE",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"
            ),
            path_params=[param[str]("shipping-template-id", shipping_template_id)],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:write"),
            decoder=empty_response,
            error_mapper=delete_shipping_template_error_mapper,
            request_options=request_options,
        )

    def get_shipping_template_by_id(
        self, shipping_template_id: str, *, request_options: RequestOptionsOrDict | None = None
    ) -> ApiResult[ShippingTemplate, GetShippingTemplateByIdErrorBody]:
        """Returns the shipping template identified by ``shipping-template-id``.

        Args:
            shipping_template_id: The unique identifier of the shipping template.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"
            ),
            path_params=[param[str]("shipping-template-id", shipping_template_id)],
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:read"),
            decoder=json_decoder[ShippingTemplate],
            error_mapper=get_shipping_template_by_id_error_mapper,
            request_options=request_options,
        )

    def list_shipping_templates(
        self,
        *,
        page_size: int | None = 100,
        next_token: str | None = None,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[ListShippingTemplatesResponse, ListShippingTemplatesErrorBody]:
        """Returns the shipping templates registered to the seller, one page at a time (V3 parity:
        ``getAllShippingTemplates``).

        Results use cursor pagination. Pass ``payload.nextToken`` from a response as the ``nextToken`` query parameter
        on the next request to fetch the following page. When ``payload.nextToken`` is absent, there are no more pages.
        Tokens are opaque to clients.

        Args:
            page_size: Maximum number of shipping templates to return per page.
            next_token: Pagination token returned in ``payload.nextToken`` from the previous response. Use it to
                retrieve the next page of shipping templates.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates"
            ),
            query_params=[param[int | None]("pageSize", page_size), param[str | None]("nextToken", next_token)],
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:read"),
            decoder=json_decoder[ListShippingTemplatesResponse],
            error_mapper=list_shipping_templates_error_mapper,
            request_options=request_options,
        )

    def update_shipping_template(
        self,
        shipping_template_id: str,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[None, UpdateShippingTemplateErrorBody]:
        """Updates the shipping template identified by ``shipping-template-id``. Unlike create, this also accepts a
        DEFAULT template: sellers may modify a system-created DEFAULT template. The request body replaces the template:
        send the complete template, including every ship method and configuration to keep. The template ID is taken from
        the path; AFS carries it in the mutation input, and the facade sets it. Returns 204 on success with no body. On
        error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to update.
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="PUT",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"
            ),
            path_params=[param[str]("shipping-template-id", shipping_template_id)],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[CreateShippingTemplateRequest | CreateShippingTemplateRequestDict](body),
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:write"),
            decoder=empty_response,
            error_mapper=update_shipping_template_error_mapper,
            request_options=request_options,
        )


class AsyncShippingTemplateApiWithRawResponse(SecuredRawResponse[AsyncRawClient, Server, AsyncAuthSchemes]):
    async def create_shipping_template(
        self,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[ShippingTemplate, CreateShippingTemplateErrorBody]:
        """Creates a new shipping template for the seller and returns the created template, including its generated
        ``shippingTemplateId``. ``type: DEFAULT`` is rejected with 400 -- DEFAULT templates are system-created, not
        seller-created.

        Args:
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="POST",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates"
            ),
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[CreateShippingTemplateRequest | CreateShippingTemplateRequestDict](body),
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:write"),
            decoder=async_json_decoder[ShippingTemplate],
            error_mapper=create_shipping_template_error_mapper,
            request_options=request_options,
        )

    async def delete_shipping_template(
        self, shipping_template_id: str, *, request_options: AsyncRequestOptionsOrDict | None = None
    ) -> ApiResult[None, DeleteShippingTemplateErrorBody]:
        """Deletes the shipping template identified by ``shipping-template-id``. Returns 204 on success with no body.
        AFS echoes the deleted ``id``; the facade drops it. On error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to delete.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="DELETE",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"
            ),
            path_params=[param[str]("shipping-template-id", shipping_template_id)],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:write"),
            decoder=async_empty_response,
            error_mapper=delete_shipping_template_error_mapper,
            request_options=request_options,
        )

    async def get_shipping_template_by_id(
        self, shipping_template_id: str, *, request_options: AsyncRequestOptionsOrDict | None = None
    ) -> ApiResult[ShippingTemplate, GetShippingTemplateByIdErrorBody]:
        """Returns the shipping template identified by ``shipping-template-id``.

        Args:
            shipping_template_id: The unique identifier of the shipping template.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"
            ),
            path_params=[param[str]("shipping-template-id", shipping_template_id)],
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:read"),
            decoder=async_json_decoder[ShippingTemplate],
            error_mapper=get_shipping_template_by_id_error_mapper,
            request_options=request_options,
        )

    async def list_shipping_templates(
        self,
        *,
        page_size: int | None = 100,
        next_token: str | None = None,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[ListShippingTemplatesResponse, ListShippingTemplatesErrorBody]:
        """Returns the shipping templates registered to the seller, one page at a time (V3 parity:
        ``getAllShippingTemplates``).

        Results use cursor pagination. Pass ``payload.nextToken`` from a response as the ``nextToken`` query parameter
        on the next request to fetch the following page. When ``payload.nextToken`` is absent, there are no more pages.
        Tokens are opaque to clients.

        Args:
            page_size: Maximum number of shipping templates to return per page.
            next_token: Pagination token returned in ``payload.nextToken`` from the previous response. Use it to
                retrieve the next page of shipping templates.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates"
            ),
            query_params=[param[int | None]("pageSize", page_size), param[str | None]("nextToken", next_token)],
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:read"),
            decoder=async_json_decoder[ListShippingTemplatesResponse],
            error_mapper=list_shipping_templates_error_mapper,
            request_options=request_options,
        )

    async def update_shipping_template(
        self,
        shipping_template_id: str,
        body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict,
        *,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[None, UpdateShippingTemplateErrorBody]:
        """Updates the shipping template identified by ``shipping-template-id``. Unlike create, this also accepts a
        DEFAULT template: sellers may modify a system-created DEFAULT template. The request body replaces the template:
        send the complete template, including every ship method and configuration to keep. The template ID is taken from
        the path; AFS carries it in the mutation input, and the facade sets it. Returns 204 on success with no body. On
        error, returns the standard error envelope.

        Args:
            shipping_template_id: The unique identifier of the shipping template to update.
            body: The request body.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="PUT",
            url_template=self._server.default_catalog_items(
                "/v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}"
            ),
            path_params=[param[str]("shipping-template-id", shipping_template_id)],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[CreateShippingTemplateRequest | CreateShippingTemplateRequestDict](body),
            auth_scheme=for_scopes(self._auth.seller_auth, "seller-api:fulfillment:write"),
            decoder=async_empty_response,
            error_mapper=update_shipping_template_error_mapper,
            request_options=request_options,
        )
