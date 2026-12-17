export const city = {
  /* metadata: { "databaseName": "Pagila", "schemaName": "public" } */
  type: "table",
  id: 230,
  name: "City",
  fields: {
    city: {
      /* metadata: { "displayName": "City", "baseType": "type/Text", "semanticType": "type/City" } */
      type: "column",
      name: "city",
      slug: "city",
      jsType: "string",
      fieldId: 2451,
      tableId: 230
    },
    cityId: {
      /* metadata: { "displayName": "City ID", "baseType": "type/Integer", "semanticType": "type/PK" } */
      type: "column",
      name: "city_id",
      slug: "city_id",
      jsType: "number",
      fieldId: 2450,
      tableId: 230
    },
    countryId: {
      /* metadata: { "displayName": "Country ID", "baseType": "type/Integer", "semanticType": "type/FK" } */
      type: "column",
      name: "country_id",
      slug: "country_id",
      jsType: "number",
      fieldId: 2452,
      tableId: 230
    },
    lastUpdate: {
      /* metadata: { "displayName": "Last Update", "baseType": "type/DateTimeWithLocalTZ", "semanticType": "type/UpdatedTimestamp" } */
      type: "column",
      name: "last_update",
      slug: "last_update",
      jsType: "Date",
      fieldId: 2453,
      tableId: 230
    }
  },
  measures: {
    count: {
      /* metadata: { "entityId": "I5-HUWEigf8drg6iEA5mp" } */
      type: "measure",
      id: 1,
      tableId: 230,
      name: "Count",
      columns: [
        {
          /* metadata: { "displayName": "Count", "baseType": "type/Integer", "semanticType": "type/Quantity" } */
          type: "column",
          name: "count",
          jsType: "number"
        }
      ]
    }
  }
} as const;

export const film = {
  /* metadata: { "databaseName": "Pagila", "schemaName": "public" } */
  type: "table",
  id: 234,
  name: "Film",
  fields: {
    description: {
      /* metadata: { "displayName": "Description", "baseType": "type/Text", "semanticType": "type/Description" } */
      type: "column",
      name: "description",
      slug: "description",
      jsType: "string",
      fieldId: 2479,
      tableId: 234
    },
    filmId: {
      /* metadata: { "displayName": "Film ID", "baseType": "type/Integer", "semanticType": "type/PK" } */
      type: "column",
      name: "film_id",
      slug: "film_id",
      jsType: "number",
      fieldId: 2477,
      tableId: 234
    },
    fulltext: {
      /* metadata: { "displayName": "Fulltext", "baseType": "type/*" } */
      type: "column",
      name: "fulltext",
      slug: "fulltext",
      jsType: "unknown",
      fieldId: 2490,
      tableId: 234
    },
    languageId: {
      /* metadata: { "displayName": "Language ID", "baseType": "type/Integer", "semanticType": "type/FK" } */
      type: "column",
      name: "language_id",
      slug: "language_id",
      jsType: "number",
      fieldId: 2481,
      tableId: 234
    },
    lastUpdate: {
      /* metadata: { "displayName": "Last Update", "baseType": "type/DateTimeWithLocalTZ", "semanticType": "type/UpdatedTimestamp" } */
      type: "column",
      name: "last_update",
      slug: "last_update",
      jsType: "Date",
      fieldId: 2488,
      tableId: 234
    },
    length: {
      /* metadata: { "displayName": "Length", "baseType": "type/Integer" } */
      type: "column",
      name: "length",
      slug: "length",
      jsType: "number",
      fieldId: 2485,
      tableId: 234
    },
    lengthHours: {
      /* metadata: { "displayName": "Length Hours", "baseType": "type/Decimal" } */
      type: "column",
      name: "length_hours",
      slug: "length_hours",
      jsType: "number",
      fieldId: 2491,
      tableId: 234
    },
    originalLanguageId: {
      /* metadata: { "displayName": "Original Language ID", "baseType": "type/Integer", "semanticType": "type/FK" } */
      type: "column",
      name: "original_language_id",
      slug: "original_language_id",
      jsType: "number",
      fieldId: 2482,
      tableId: 234
    },
    rating: {
      /* metadata: { "displayName": "Rating", "baseType": "type/PostgresEnum", "semanticType": "type/Category" } */
      type: "column",
      name: "rating",
      slug: "rating",
      jsType: "string",
      fieldId: 2487,
      tableId: 234
    },
    releaseYear: {
      /* metadata: { "displayName": "Release Year", "baseType": "type/Integer" } */
      type: "column",
      name: "release_year",
      slug: "release_year",
      jsType: "number",
      fieldId: 2480,
      tableId: 234
    },
    rentalDuration: {
      /* metadata: { "displayName": "Rental Duration", "baseType": "type/Integer", "semanticType": "type/Duration" } */
      type: "column",
      name: "rental_duration",
      slug: "rental_duration",
      jsType: "number",
      fieldId: 2483,
      tableId: 234
    },
    rentalRate: {
      /* metadata: { "displayName": "Rental Rate", "baseType": "type/Decimal", "semanticType": "type/Share" } */
      type: "column",
      name: "rental_rate",
      slug: "rental_rate",
      jsType: "number",
      fieldId: 2484,
      tableId: 234
    },
    replacementCost: {
      /* metadata: { "displayName": "Replacement Cost", "baseType": "type/Decimal", "semanticType": "type/Cost" } */
      type: "column",
      name: "replacement_cost",
      slug: "replacement_cost",
      jsType: "number",
      fieldId: 2486,
      tableId: 234
    },
    specialFeatures: {
      /* metadata: { "displayName": "Special Features", "baseType": "type/*" } */
      type: "column",
      name: "special_features",
      slug: "special_features",
      jsType: "unknown",
      fieldId: 2489,
      tableId: 234
    },
    title: {
      /* metadata: { "displayName": "Title", "baseType": "type/Text", "semanticType": "type/Title" } */
      type: "column",
      name: "title",
      slug: "title",
      jsType: "string",
      fieldId: 2478,
      tableId: 234
    }
  }
} as const;

export const schema = {
  schemaVersion: 3,
  generatedAt: "2026-12-17T14:48:18.429112768Z",
  metabase: {
    instanceUrl: "http://localhost:3000"
  },
  tables: {
    city,
    film
  },
  metrics: { }
} as const;
