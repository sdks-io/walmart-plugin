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
    async_json_decoder,
    json_body,
    json_decoder,
    param,
    unwrap,
)
from ..errors.delete_listings_item_error import DeleteListingsItemErrorBody, delete_listings_item_error_mapper
from ..errors.get_listings_item_error import GetListingsItemErrorBody, get_listings_item_error_mapper
from ..errors.patch_listings_item_error import PatchListingsItemErrorBody, patch_listings_item_error_mapper
from ..errors.put_listings_item_error import PutListingsItemErrorBody, put_listings_item_error_mapper
from ..errors.search_listings_items_error import SearchListingsItemsErrorBody, search_listings_items_error_mapper
from ..models.enums.identifier_type_listings_items import IdentifierTypeListingsItemsOrStr
from ..models.enums.included_datum_listings_items import IncludedDatumListingsItemsOrStr
from ..models.enums.included_datum_search_listings_items import IncludedDatumSearchListingsItemsOrStr
from ..models.enums.sort_by import SortByOrStr
from ..models.enums.sort_order import SortOrder, SortOrderOrStr
from ..models.item_listings_items import ItemListingsItems
from ..models.item_search_results_listings_items import ItemSearchResultsListingsItems
from ..models.listings_item_patch_request import ListingsItemPatchRequest, ListingsItemPatchRequestDict
from ..models.listings_item_put_request import ListingsItemPutRequest, ListingsItemPutRequestDict
from ..models.listings_item_submission_response import ListingsItemSubmissionResponse
from ..server.server import Server


class ListingsItems:
    def __init__(self, client: RawClient, server: Server, auth: AuthSchemes) -> None:
        self._with_raw_response = ListingsItemsWithRawResponse(client, server, auth)

    def delete_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        request_options: RequestOptionsOrDict | None = None,
    ) -> ListingsItemSubmissionResponse:
        """Submits a request to delete a seller's listing, identified by the seller ID and seller SKU, for the specified
        marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Successfully submitted

        Raises:
            ApiError: Bad request Forbidden Not found Rate limit exceeded Internal server error ``error`` is ``ErrorList
                | RawError``."""
        return unwrap(
            self._with_raw_response.delete_listings_item(
                seller_id, sku, marketplace_ids, issue_locale=issue_locale, request_options=request_options
            ),
        )

    def get_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        included_data: list[IncludedDatumListingsItemsOrStr] | None = None,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ItemListingsItems:
        """Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            included_data: Listing details to include in the response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Success

        Raises:
            ApiError: Bad request Forbidden Not found Rate limit exceeded Internal server error ``error`` is ``ErrorList
                | RawError``."""
        return unwrap(
            self._with_raw_response.get_listings_item(
                seller_id,
                sku,
                marketplace_ids,
                issue_locale=issue_locale,
                included_data=included_data,
                request_options=request_options,
            ),
        )

    def patch_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPatchRequest | ListingsItemPatchRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: RequestOptionsOrDict | None = None,
    ) -> ListingsItemSubmissionResponse:
        """Submits a request to partially update an existing seller's listing, identified by the seller ID and seller
        SKU, for the specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: Information required to partially update a listing.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Successfully submitted

        Raises:
            ApiError: Bad request Forbidden Not found Rate limit exceeded Internal server error ``error`` is ``ErrorList
                | RawError``."""
        return unwrap(
            self._with_raw_response.patch_listings_item(
                seller_id, sku, marketplace_ids, body, issue_locale=issue_locale, request_options=request_options
            ),
        )

    def put_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPutRequest | ListingsItemPutRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: RequestOptionsOrDict | None = None,
    ) -> ListingsItemSubmissionResponse:
        """Submits a request to create or fully update the listing identified by the seller ID and seller SKU for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: The request body.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Successfully submitted

        Raises:
            ApiError: Bad request Forbidden Rate limit exceeded Internal server error ``error`` is ``ErrorList |
                RawError``."""
        return unwrap(
            self._with_raw_response.put_listings_item(
                seller_id, sku, marketplace_ids, body, issue_locale=issue_locale, request_options=request_options
            ),
        )

    def search_listings_items(
        self,
        seller_id: str,
        marketplace_ids: list[str],
        *,
        included_data: list[IncludedDatumSearchListingsItemsOrStr] | None = None,
        identifier_type: IdentifierTypeListingsItemsOrStr | None = None,
        identifier_value: str | None = None,
        lifecycle_status: list[str] | None = None,
        published_status: list[str] | None = None,
        unpublished_reasons: list[str] | None = None,
        inventory_status: list[str] | None = None,
        fulfillment_type: list[str] | None = None,
        min_customer_rating: float | None = None,
        max_customer_rating: float | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
        sort_by: SortByOrStr | None = None,
        sort_order: SortOrderOrStr | None = SortOrder.ASC,
        page_size: int | None = 10,
        page_token: str | None = None,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ItemSearchResultsListingsItems:
        """Retrieves a paginated list of a seller's listings items for the specified marketplaces. Supports filtering
        and sorting to narrow and organize search results.

        Args:
            seller_id: Unique identifier of the seller.
            marketplace_ids: Value sent with the request.
            included_data: Listing details to include in the response, such as summaries, attributes, issues, and
                offers.
            identifier_type: Listing field to search by, such as product name, seller SKU, GTIN, or Walmart item ID.
                Specify the value to search for in ``identifierValue``.
            identifier_value: Value to search for in the field selected by ``identifierType``. For example, if
                ``identifierType`` is ``sku``, enter the seller SKU you want to find. This parameter is ignored if
                ``identifierType`` is omitted.
            lifecycle_status: Filter listings by their stage in the listing lifecycle. You can specify multiple
                statuses; the response includes listings that match at least one of them.
            published_status: Filter listings by publication status. You can specify multiple statuses; the response
                includes listings that match at least one of them.
            unpublished_reasons: Filter listings by the reason they are unpublished. You can specify multiple reasons;
                the response includes listings that match at least one of them.
            inventory_status: Filter listings by inventory status. If you provide multiple statuses, a listing is
                returned if it matches at least one status.
            fulfillment_type: Filter listings by fulfillment type. If you provide multiple types, a listing is returned
                if it matches at least one type.
            min_customer_rating: Minimum customer rating for listings in the results. Listings with this rating or
                higher are included.
            max_customer_rating: Maximum customer rating for listings in the results. Listings with this rating or lower
                are included.
            min_price: Minimum price for listings in the results. Listings with this price or higher are included.
            max_price: Maximum price for listings in the results. Listings with this price or lower are included.
            sort_by: Field used to sort the results. For example, use ``customerRating`` to sort listings by customer
                rating.
            sort_order: Order in which to sort the results. Use ``ASC`` for ascending or ``DESC`` for descending. This
                parameter is ignored if ``sortBy`` is omitted.
            page_size: Maximum number of listings to return per page.
            page_token: Token used to retrieve the next page of results. Pass the ``nextToken`` returned in the previous
                response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Success

        Raises:
            ApiError: Bad request Forbidden Rate limit exceeded Internal server error ``error`` is ``ErrorList |
                RawError``."""
        return unwrap(
            self._with_raw_response.search_listings_items(
                seller_id,
                marketplace_ids,
                included_data=included_data,
                identifier_type=identifier_type,
                identifier_value=identifier_value,
                lifecycle_status=lifecycle_status,
                published_status=published_status,
                unpublished_reasons=unpublished_reasons,
                inventory_status=inventory_status,
                fulfillment_type=fulfillment_type,
                min_customer_rating=min_customer_rating,
                max_customer_rating=max_customer_rating,
                min_price=min_price,
                max_price=max_price,
                sort_by=sort_by,
                sort_order=sort_order,
                page_size=page_size,
                page_token=page_token,
                request_options=request_options,
            ),
        )

    @property
    def with_raw_response(self) -> ListingsItemsWithRawResponse:
        return self._with_raw_response


class AsyncListingsItems:
    def __init__(self, client: AsyncRawClient, server: Server, auth: AsyncAuthSchemes) -> None:
        self._with_raw_response = AsyncListingsItemsWithRawResponse(client, server, auth)

    async def delete_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ListingsItemSubmissionResponse:
        """Submits a request to delete a seller's listing, identified by the seller ID and seller SKU, for the specified
        marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Successfully submitted

        Raises:
            ApiError: Bad request Forbidden Not found Rate limit exceeded Internal server error ``error`` is ``ErrorList
                | RawError``."""
        return unwrap(
            await self._with_raw_response.delete_listings_item(
                seller_id, sku, marketplace_ids, issue_locale=issue_locale, request_options=request_options
            ),
        )

    async def get_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        included_data: list[IncludedDatumListingsItemsOrStr] | None = None,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ItemListingsItems:
        """Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            included_data: Listing details to include in the response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Success

        Raises:
            ApiError: Bad request Forbidden Not found Rate limit exceeded Internal server error ``error`` is ``ErrorList
                | RawError``."""
        return unwrap(
            await self._with_raw_response.get_listings_item(
                seller_id,
                sku,
                marketplace_ids,
                issue_locale=issue_locale,
                included_data=included_data,
                request_options=request_options,
            ),
        )

    async def patch_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPatchRequest | ListingsItemPatchRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ListingsItemSubmissionResponse:
        """Submits a request to partially update an existing seller's listing, identified by the seller ID and seller
        SKU, for the specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: Information required to partially update a listing.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Successfully submitted

        Raises:
            ApiError: Bad request Forbidden Not found Rate limit exceeded Internal server error ``error`` is ``ErrorList
                | RawError``."""
        return unwrap(
            await self._with_raw_response.patch_listings_item(
                seller_id, sku, marketplace_ids, body, issue_locale=issue_locale, request_options=request_options
            ),
        )

    async def put_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPutRequest | ListingsItemPutRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ListingsItemSubmissionResponse:
        """Submits a request to create or fully update the listing identified by the seller ID and seller SKU for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: The request body.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Successfully submitted

        Raises:
            ApiError: Bad request Forbidden Rate limit exceeded Internal server error ``error`` is ``ErrorList |
                RawError``."""
        return unwrap(
            await self._with_raw_response.put_listings_item(
                seller_id, sku, marketplace_ids, body, issue_locale=issue_locale, request_options=request_options
            ),
        )

    async def search_listings_items(
        self,
        seller_id: str,
        marketplace_ids: list[str],
        *,
        included_data: list[IncludedDatumSearchListingsItemsOrStr] | None = None,
        identifier_type: IdentifierTypeListingsItemsOrStr | None = None,
        identifier_value: str | None = None,
        lifecycle_status: list[str] | None = None,
        published_status: list[str] | None = None,
        unpublished_reasons: list[str] | None = None,
        inventory_status: list[str] | None = None,
        fulfillment_type: list[str] | None = None,
        min_customer_rating: float | None = None,
        max_customer_rating: float | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
        sort_by: SortByOrStr | None = None,
        sort_order: SortOrderOrStr | None = SortOrder.ASC,
        page_size: int | None = 10,
        page_token: str | None = None,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ItemSearchResultsListingsItems:
        """Retrieves a paginated list of a seller's listings items for the specified marketplaces. Supports filtering
        and sorting to narrow and organize search results.

        Args:
            seller_id: Unique identifier of the seller.
            marketplace_ids: Value sent with the request.
            included_data: Listing details to include in the response, such as summaries, attributes, issues, and
                offers.
            identifier_type: Listing field to search by, such as product name, seller SKU, GTIN, or Walmart item ID.
                Specify the value to search for in ``identifierValue``.
            identifier_value: Value to search for in the field selected by ``identifierType``. For example, if
                ``identifierType`` is ``sku``, enter the seller SKU you want to find. This parameter is ignored if
                ``identifierType`` is omitted.
            lifecycle_status: Filter listings by their stage in the listing lifecycle. You can specify multiple
                statuses; the response includes listings that match at least one of them.
            published_status: Filter listings by publication status. You can specify multiple statuses; the response
                includes listings that match at least one of them.
            unpublished_reasons: Filter listings by the reason they are unpublished. You can specify multiple reasons;
                the response includes listings that match at least one of them.
            inventory_status: Filter listings by inventory status. If you provide multiple statuses, a listing is
                returned if it matches at least one status.
            fulfillment_type: Filter listings by fulfillment type. If you provide multiple types, a listing is returned
                if it matches at least one type.
            min_customer_rating: Minimum customer rating for listings in the results. Listings with this rating or
                higher are included.
            max_customer_rating: Maximum customer rating for listings in the results. Listings with this rating or lower
                are included.
            min_price: Minimum price for listings in the results. Listings with this price or higher are included.
            max_price: Maximum price for listings in the results. Listings with this price or lower are included.
            sort_by: Field used to sort the results. For example, use ``customerRating`` to sort listings by customer
                rating.
            sort_order: Order in which to sort the results. Use ``ASC`` for ascending or ``DESC`` for descending. This
                parameter is ignored if ``sortBy`` is omitted.
            page_size: Maximum number of listings to return per page.
            page_token: Token used to retrieve the next page of results. Pass the ``nextToken`` returned in the previous
                response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            Success

        Raises:
            ApiError: Bad request Forbidden Rate limit exceeded Internal server error ``error`` is ``ErrorList |
                RawError``."""
        return unwrap(
            await self._with_raw_response.search_listings_items(
                seller_id,
                marketplace_ids,
                included_data=included_data,
                identifier_type=identifier_type,
                identifier_value=identifier_value,
                lifecycle_status=lifecycle_status,
                published_status=published_status,
                unpublished_reasons=unpublished_reasons,
                inventory_status=inventory_status,
                fulfillment_type=fulfillment_type,
                min_customer_rating=min_customer_rating,
                max_customer_rating=max_customer_rating,
                min_price=min_price,
                max_price=max_price,
                sort_by=sort_by,
                sort_order=sort_order,
                page_size=page_size,
                page_token=page_token,
                request_options=request_options,
            ),
        )

    @property
    def with_raw_response(self) -> AsyncListingsItemsWithRawResponse:
        return self._with_raw_response


class ListingsItemsWithRawResponse(SecuredRawResponse[RawClient, Server, AuthSchemes]):
    def delete_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[ListingsItemSubmissionResponse, DeleteListingsItemErrorBody]:
        """Submits a request to delete a seller's listing, identified by the seller ID and seller SKU, for the specified
        marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="DELETE",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
            ],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            auth_scheme=self._auth.seller_auth,
            decoder=json_decoder[ListingsItemSubmissionResponse],
            error_mapper=delete_listings_item_error_mapper,
            request_options=request_options,
        )

    def get_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        included_data: list[IncludedDatumListingsItemsOrStr] | None = None,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[ItemListingsItems, GetListingsItemErrorBody]:
        """Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            included_data: Listing details to include in the response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
                param[list[IncludedDatumListingsItemsOrStr] | None]("includedData", included_data, style="csv"),
            ],
            auth_scheme=self._auth.seller_auth,
            decoder=json_decoder[ItemListingsItems],
            error_mapper=get_listings_item_error_mapper,
            request_options=request_options,
        )

    def patch_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPatchRequest | ListingsItemPatchRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[ListingsItemSubmissionResponse, PatchListingsItemErrorBody]:
        """Submits a request to partially update an existing seller's listing, identified by the seller ID and seller
        SKU, for the specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: Information required to partially update a listing.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="PATCH",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
            ],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[ListingsItemPatchRequest | ListingsItemPatchRequestDict](body),
            auth_scheme=self._auth.seller_auth,
            decoder=json_decoder[ListingsItemSubmissionResponse],
            error_mapper=patch_listings_item_error_mapper,
            request_options=request_options,
        )

    def put_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPutRequest | ListingsItemPutRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[ListingsItemSubmissionResponse, PutListingsItemErrorBody]:
        """Submits a request to create or fully update the listing identified by the seller ID and seller SKU for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: The request body.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="PUT",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
            ],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[ListingsItemPutRequest | ListingsItemPutRequestDict](body),
            auth_scheme=self._auth.seller_auth,
            decoder=json_decoder[ListingsItemSubmissionResponse],
            error_mapper=put_listings_item_error_mapper,
            request_options=request_options,
        )

    def search_listings_items(
        self,
        seller_id: str,
        marketplace_ids: list[str],
        *,
        included_data: list[IncludedDatumSearchListingsItemsOrStr] | None = None,
        identifier_type: IdentifierTypeListingsItemsOrStr | None = None,
        identifier_value: str | None = None,
        lifecycle_status: list[str] | None = None,
        published_status: list[str] | None = None,
        unpublished_reasons: list[str] | None = None,
        inventory_status: list[str] | None = None,
        fulfillment_type: list[str] | None = None,
        min_customer_rating: float | None = None,
        max_customer_rating: float | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
        sort_by: SortByOrStr | None = None,
        sort_order: SortOrderOrStr | None = SortOrder.ASC,
        page_size: int | None = 10,
        page_token: str | None = None,
        request_options: RequestOptionsOrDict | None = None,
    ) -> ApiResult[ItemSearchResultsListingsItems, SearchListingsItemsErrorBody]:
        """Retrieves a paginated list of a seller's listings items for the specified marketplaces. Supports filtering
        and sorting to narrow and organize search results.

        Args:
            seller_id: Unique identifier of the seller.
            marketplace_ids: Value sent with the request.
            included_data: Listing details to include in the response, such as summaries, attributes, issues, and
                offers.
            identifier_type: Listing field to search by, such as product name, seller SKU, GTIN, or Walmart item ID.
                Specify the value to search for in ``identifierValue``.
            identifier_value: Value to search for in the field selected by ``identifierType``. For example, if
                ``identifierType`` is ``sku``, enter the seller SKU you want to find. This parameter is ignored if
                ``identifierType`` is omitted.
            lifecycle_status: Filter listings by their stage in the listing lifecycle. You can specify multiple
                statuses; the response includes listings that match at least one of them.
            published_status: Filter listings by publication status. You can specify multiple statuses; the response
                includes listings that match at least one of them.
            unpublished_reasons: Filter listings by the reason they are unpublished. You can specify multiple reasons;
                the response includes listings that match at least one of them.
            inventory_status: Filter listings by inventory status. If you provide multiple statuses, a listing is
                returned if it matches at least one status.
            fulfillment_type: Filter listings by fulfillment type. If you provide multiple types, a listing is returned
                if it matches at least one type.
            min_customer_rating: Minimum customer rating for listings in the results. Listings with this rating or
                higher are included.
            max_customer_rating: Maximum customer rating for listings in the results. Listings with this rating or lower
                are included.
            min_price: Minimum price for listings in the results. Listings with this price or higher are included.
            max_price: Maximum price for listings in the results. Listings with this price or lower are included.
            sort_by: Field used to sort the results. For example, use ``customerRating`` to sort listings by customer
                rating.
            sort_order: Order in which to sort the results. Use ``ASC`` for ascending or ``DESC`` for descending. This
                parameter is ignored if ``sortBy`` is omitted.
            page_size: Maximum number of listings to return per page.
            page_token: Token used to retrieve the next page of results. Pass the ``nextToken`` returned in the previous
                response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}"),
            path_params=[param[str]("seller-id", seller_id)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[list[IncludedDatumSearchListingsItemsOrStr] | None]("includedData", included_data, style="csv"),
                param[IdentifierTypeListingsItemsOrStr | None]("identifierType", identifier_type),
                param[str | None]("identifierValue", identifier_value),
                param[list[str] | None]("lifecycleStatus", lifecycle_status, style="csv"),
                param[list[str] | None]("publishedStatus", published_status, style="csv"),
                param[list[str] | None]("unpublishedReasons", unpublished_reasons, style="csv"),
                param[list[str] | None]("inventoryStatus", inventory_status, style="csv"),
                param[list[str] | None]("fulfillmentType", fulfillment_type, style="csv"),
                param[float | None]("minCustomerRating", min_customer_rating),
                param[float | None]("maxCustomerRating", max_customer_rating),
                param[float | None]("minPrice", min_price),
                param[float | None]("maxPrice", max_price),
                param[SortByOrStr | None]("sortBy", sort_by),
                param[SortOrderOrStr | None]("sortOrder", sort_order),
                param[int | None]("pageSize", page_size),
                param[str | None]("pageToken", page_token),
            ],
            auth_scheme=self._auth.seller_auth,
            decoder=json_decoder[ItemSearchResultsListingsItems],
            error_mapper=search_listings_items_error_mapper,
            request_options=request_options,
        )


class AsyncListingsItemsWithRawResponse(SecuredRawResponse[AsyncRawClient, Server, AsyncAuthSchemes]):
    async def delete_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[ListingsItemSubmissionResponse, DeleteListingsItemErrorBody]:
        """Submits a request to delete a seller's listing, identified by the seller ID and seller SKU, for the specified
        marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="DELETE",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
            ],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            auth_scheme=self._auth.seller_auth,
            decoder=async_json_decoder[ListingsItemSubmissionResponse],
            error_mapper=delete_listings_item_error_mapper,
            request_options=request_options,
        )

    async def get_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        *,
        issue_locale: str | None = "en_US",
        included_data: list[IncludedDatumListingsItemsOrStr] | None = None,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[ItemListingsItems, GetListingsItemErrorBody]:
        """Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            included_data: Listing details to include in the response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
                param[list[IncludedDatumListingsItemsOrStr] | None]("includedData", included_data, style="csv"),
            ],
            auth_scheme=self._auth.seller_auth,
            decoder=async_json_decoder[ItemListingsItems],
            error_mapper=get_listings_item_error_mapper,
            request_options=request_options,
        )

    async def patch_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPatchRequest | ListingsItemPatchRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[ListingsItemSubmissionResponse, PatchListingsItemErrorBody]:
        """Submits a request to partially update an existing seller's listing, identified by the seller ID and seller
        SKU, for the specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: Information required to partially update a listing.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="PATCH",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
            ],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[ListingsItemPatchRequest | ListingsItemPatchRequestDict](body),
            auth_scheme=self._auth.seller_auth,
            decoder=async_json_decoder[ListingsItemSubmissionResponse],
            error_mapper=patch_listings_item_error_mapper,
            request_options=request_options,
        )

    async def put_listings_item(
        self,
        seller_id: str,
        sku: str,
        marketplace_ids: list[str],
        body: ListingsItemPutRequest | ListingsItemPutRequestDict,
        *,
        issue_locale: str | None = "en_US",
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[ListingsItemSubmissionResponse, PutListingsItemErrorBody]:
        """Submits a request to create or fully update the listing identified by the seller ID and seller SKU for the
        specified marketplaces.

        Args:
            seller_id: Unique identifier of the seller.
            sku: Seller SKU that identifies the listing.
            marketplace_ids: Value sent with the request.
            body: The request body.
            issue_locale: Locale used for issue messages. Defaults to ``en_US``.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="PUT",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}/{sku}"),
            path_params=[param[str]("seller-id", seller_id), param[str]("sku", sku)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[str | None]("issueLocale", issue_locale),
            ],
            headers=[param[UUID]("Idempotency-Key", uuid4())],
            body=json_body[ListingsItemPutRequest | ListingsItemPutRequestDict](body),
            auth_scheme=self._auth.seller_auth,
            decoder=async_json_decoder[ListingsItemSubmissionResponse],
            error_mapper=put_listings_item_error_mapper,
            request_options=request_options,
        )

    async def search_listings_items(
        self,
        seller_id: str,
        marketplace_ids: list[str],
        *,
        included_data: list[IncludedDatumSearchListingsItemsOrStr] | None = None,
        identifier_type: IdentifierTypeListingsItemsOrStr | None = None,
        identifier_value: str | None = None,
        lifecycle_status: list[str] | None = None,
        published_status: list[str] | None = None,
        unpublished_reasons: list[str] | None = None,
        inventory_status: list[str] | None = None,
        fulfillment_type: list[str] | None = None,
        min_customer_rating: float | None = None,
        max_customer_rating: float | None = None,
        min_price: float | None = None,
        max_price: float | None = None,
        sort_by: SortByOrStr | None = None,
        sort_order: SortOrderOrStr | None = SortOrder.ASC,
        page_size: int | None = 10,
        page_token: str | None = None,
        request_options: AsyncRequestOptionsOrDict | None = None,
    ) -> ApiResult[ItemSearchResultsListingsItems, SearchListingsItemsErrorBody]:
        """Retrieves a paginated list of a seller's listings items for the specified marketplaces. Supports filtering
        and sorting to narrow and organize search results.

        Args:
            seller_id: Unique identifier of the seller.
            marketplace_ids: Value sent with the request.
            included_data: Listing details to include in the response, such as summaries, attributes, issues, and
                offers.
            identifier_type: Listing field to search by, such as product name, seller SKU, GTIN, or Walmart item ID.
                Specify the value to search for in ``identifierValue``.
            identifier_value: Value to search for in the field selected by ``identifierType``. For example, if
                ``identifierType`` is ``sku``, enter the seller SKU you want to find. This parameter is ignored if
                ``identifierType`` is omitted.
            lifecycle_status: Filter listings by their stage in the listing lifecycle. You can specify multiple
                statuses; the response includes listings that match at least one of them.
            published_status: Filter listings by publication status. You can specify multiple statuses; the response
                includes listings that match at least one of them.
            unpublished_reasons: Filter listings by the reason they are unpublished. You can specify multiple reasons;
                the response includes listings that match at least one of them.
            inventory_status: Filter listings by inventory status. If you provide multiple statuses, a listing is
                returned if it matches at least one status.
            fulfillment_type: Filter listings by fulfillment type. If you provide multiple types, a listing is returned
                if it matches at least one type.
            min_customer_rating: Minimum customer rating for listings in the results. Listings with this rating or
                higher are included.
            max_customer_rating: Maximum customer rating for listings in the results. Listings with this rating or lower
                are included.
            min_price: Minimum price for listings in the results. Listings with this price or higher are included.
            max_price: Maximum price for listings in the results. Listings with this price or lower are included.
            sort_by: Field used to sort the results. For example, use ``customerRating`` to sort listings by customer
                rating.
            sort_order: Order in which to sort the results. Use ``ASC`` for ascending or ``DESC`` for descending. This
                parameter is ignored if ``sortBy`` is omitted.
            page_size: Maximum number of listings to return per page.
            page_token: Token used to retrieve the next page of results. Pass the ``nextToken`` returned in the previous
                response.
            request_options: Per-call overrides for this one request, such as a timeout, extra headers, or its retry
                count and statuses.

        Returns:
            An ``ApiResult`` holding the deserialized response or the error body."""
        return await self._client.execute(
            http_method="GET",
            url_template=self._server.default_catalog_items("/v4/items/listings/{seller-id}"),
            path_params=[param[str]("seller-id", seller_id)],
            query_params=[
                param[list[str]]("marketplaceIds", marketplace_ids, style="csv"),
                param[list[IncludedDatumSearchListingsItemsOrStr] | None]("includedData", included_data, style="csv"),
                param[IdentifierTypeListingsItemsOrStr | None]("identifierType", identifier_type),
                param[str | None]("identifierValue", identifier_value),
                param[list[str] | None]("lifecycleStatus", lifecycle_status, style="csv"),
                param[list[str] | None]("publishedStatus", published_status, style="csv"),
                param[list[str] | None]("unpublishedReasons", unpublished_reasons, style="csv"),
                param[list[str] | None]("inventoryStatus", inventory_status, style="csv"),
                param[list[str] | None]("fulfillmentType", fulfillment_type, style="csv"),
                param[float | None]("minCustomerRating", min_customer_rating),
                param[float | None]("maxCustomerRating", max_customer_rating),
                param[float | None]("minPrice", min_price),
                param[float | None]("maxPrice", max_price),
                param[SortByOrStr | None]("sortBy", sort_by),
                param[SortOrderOrStr | None]("sortOrder", sort_order),
                param[int | None]("pageSize", page_size),
                param[str | None]("pageToken", page_token),
            ],
            auth_scheme=self._auth.seller_auth,
            decoder=async_json_decoder[ItemSearchResultsListingsItems],
            error_mapper=search_listings_items_error_mapper,
            request_options=request_options,
        )
