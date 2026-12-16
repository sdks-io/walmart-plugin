import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductTypeDefinition = {
  metaSchema?: string;
  /** JSON Schema for this product type's attributes */
  schema?: Record<string, unknown>;
  requirements?: Record<string, unknown>;
  propertyGroups?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const productTypeDefinitionProperties: s.Shape<ProductTypeDefinition> = {
  metaSchema: s.optional(s.string()),
  schema: s.optional(s.record(s.string(), s.unknown())),
  requirements: s.optional(s.record(s.string(), s.unknown())),
  propertyGroups: s.optional(s.record(s.string(), s.unknown())),
};

export const productTypeDefinitionInternalSchema: Schema<ProductTypeDefinition> =
  s.object<ProductTypeDefinition>(productTypeDefinitionProperties, { additionalProperties: s.json() });

export const productTypeDefinitionSchema: Schema<ProductTypeDefinition> = s.lazySchema(() =>
  s.object<ProductTypeDefinition>(
    {
      ...productTypeDefinitionProperties,
      metaSchema: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
