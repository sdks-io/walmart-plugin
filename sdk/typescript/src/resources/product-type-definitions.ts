import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { errorListInternalSchema, type ErrorList } from "../models/error-list.js";
import {
  productTypeDefinitionInternalSchema,
  type ProductTypeDefinition,
} from "../models/product-type-definition.js";
import { productTypeListSchema, type ProductTypeList } from "../models/product-type-list.js";
import { taxonomySchema, type Taxonomy } from "../models/taxonomy.js";
import type { Servers } from "../servers.js";

export class ProductTypeDefinitions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Returns the schema for a specific product type
   *
   * @remarks
   * Returns the attribute JSON Schema for one product type. Validates the product type exists
   * against the live taxonomy (404 otherwise).
   *
   * @returns Product type definition schema
   *
   * @throws {@link ProductTypeDefinitions.GetDefinitionsProductTypeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDefinitionsProductType(
    request: ProductTypeDefinitions.GetDefinitionsProductTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<ProductTypeDefinition, ProductTypeDefinitions.GetDefinitionsProductTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/definitions/v4/productTypes/{productType}"),
        auth: this.#auth.sellerAuth,
        pathParams: [{ name: "productType", value: request.productType, schema: s.string() }],
        query: [
          { name: "sellerId", value: request.sellerId, schema: s.optional(s.string()) },
          { name: "locale", value: request.locale, schema: s.defaulted(s.string(), "en_US") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: productTypeDefinitionInternalSchema },
        errorFactory: ProductTypeDefinitions.GetDefinitionsProductTypeError,
      },
      options,
    );
  }

  /**
   * Returns the product-type taxonomy tree
   *
   * @remarks
   * Returns the category -> product-type-group -> product-type hierarchy, or the subset under one
   * category when `category` is supplied.
   *
   * **Consolidation.** Replaces four V3 operations with one V4 endpoint:
   * `items.getTaxonomyResponse`, `utilities.getTaxonomyResponse` (duplicate full-tree reads),
   * `utilities.getDepartmentList` (call this with no `category`), and `utilities.getCategories`
   * (call this with `category` set to the department/category name — the taxonomy has no separate
   * numeric department id, so the name is the identifier).
   *
   * @returns Taxonomy tree
   *
   * @throws {@link ProductTypeDefinitions.GetTaxonomyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTaxonomy(
    request: ProductTypeDefinitions.GetTaxonomyRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Taxonomy, ProductTypeDefinitions.GetTaxonomyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/definitions/v4/taxonomy"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "locale", value: request.locale, schema: s.defaulted(s.string(), "en_US") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: taxonomySchema },
        errorFactory: ProductTypeDefinitions.GetTaxonomyError,
      },
      options,
    );
  }

  /**
   * Returns a list of product type definitions
   *
   * @remarks
   * Lists product types from the Walmart Item Classification taxonomy, optionally narrowed by
   * `keywords` (substring search) or `itemName` (model-backed product-type recommendation for a
   * free-text title).
   *
   * @returns Product type list
   *
   * @throws {@link ProductTypeDefinitions.SearchDefinitionsProductTypesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link WalmartApIsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchDefinitionsProductTypes(
    request: ProductTypeDefinitions.SearchDefinitionsProductTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ProductTypeList, ProductTypeDefinitions.SearchDefinitionsProductTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCatalogItems("/definitions/v4/productTypes"),
        auth: this.#auth.sellerAuth,
        pathParams: [],
        query: [
          { name: "keywords", value: request.keywords, schema: s.optional(s.string()) },
          { name: "itemName", value: request.itemName, schema: s.optional(s.string()) },
          { name: "locale", value: request.locale, schema: s.defaulted(s.string(), "en_US") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: productTypeListSchema },
        errorFactory: ProductTypeDefinitions.SearchDefinitionsProductTypesError,
      },
      options,
    );
  }
}

export namespace ProductTypeDefinitions {
  export type GetDefinitionsProductTypeRequest = {
    productType: string;
    sellerId?: string;
    /** @default "en_US" */
    locale?: string;
  };

  export class GetDefinitionsProductTypeError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDefinitionsProductTypeError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type GetTaxonomyRequest = {
    /** Scope the response to one category (matches `TaxonomyCategory.category`). */
    category?: string;
    /** @default "en_US" */
    locale?: string;
  };

  export class GetTaxonomyError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Declared<"errorList5", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaxonomyError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 404, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList5", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }

  export type SearchDefinitionsProductTypesRequest = {
    keywords?: string;
    itemName?: string;
    /** @default "en_US" */
    locale?: string;
  };

  export class SearchDefinitionsProductTypesError extends ApiError {
    declare readonly payload:
      | Declared<"errorList", ErrorList>
      | Declared<"errorList2", ErrorList>
      | Declared<"errorList3", ErrorList>
      | Declared<"errorList4", ErrorList>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchDefinitionsProductTypesError> = [
      { on: 400, kind: "errorList", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 403, kind: "errorList2", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 429, kind: "errorList3", decode: { kind: "json", schema: errorListInternalSchema } },
      { on: 500, kind: "errorList4", decode: { kind: "json", schema: errorListInternalSchema } },
    ];
  }
}
