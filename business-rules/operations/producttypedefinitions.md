# ProductTypeDefinitions

## `GET /definitions/v4/productTypes` (`searchDefinitionsProductTypes`)

- **silent**, -/lists: keywords is sent → Product types are matched by substring. **Do:** Use keywords for substring matching on product type names, and itemName when you have a free-text title. *(spec `spec/walmart-apis.json`; `searchDefinitionsProductTypes.1`)*
- **silent**, -/values: itemName is sent → The list is a model-backed product type recommendation for the title. **Do:** Treat product types returned for itemName as recommendations and confirm the choice before listing. *(spec `spec/walmart-apis.json`; `searchDefinitionsProductTypes.2`)*

## `GET /definitions/v4/productTypes/{productType}` (`getDefinitionsProductType`)

- **loud**, state/errors: The product type does not exist in the live taxonomy → 404. **Do:** Take product type names from searchDefinitionsProductTypes or getTaxonomy before requesting a definition. *(spec `spec/walmart-apis.json`; `getDefinitionsProductType.1`)*

## `GET /definitions/v4/taxonomy` (`getTaxonomy`)

- **silent**, -/lists: category is sent → Only the subset under that category is returned; with no category the whole tree is returned. **Do:** Send the category name (not a numeric ID) to scope the taxonomy, and omit it to read the full tree. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/items.md`; `getTaxonomy.1`)*
