// definitions/sources/declaration.js

// Import the constants from your includes folder
const constants = require("includes/constants");

// --- Declare sources from the primary 'dash' dataset ---

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.CAMPAIGN_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.CREATIVE_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.DEVICE_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.MEMBER_COMPANY_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.MEMBER_COUNTRY_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.MEMBER_INDUSTRY_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.MEMBER_JOB_TITLE_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.MEMBER_REGION_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.PIVOTS_CAMPAIGN_CREATIVE_CONVERSION_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.PIVOTS_CAMPAIGN_CREATIVE_RAW,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.LOOKUP_CAMPAIGN,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.LOOKUP_CONVERSION,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.LOOKUP_CREATIVE,
});

// --- Declare sources from the 'Holini linkedin_dimensions' dataset ---

declare({
  database: constants.LI_DIMENSIONS_DATABASE,
  schema: constants.LI_DIMENSIONS_DATASET,
  name: constants.LI_DIMENSIONS_INDUSTRIES,
});

declare({
  database: constants.LI_DIMENSIONS_DATABASE,
  schema: constants.LI_DIMENSIONS_DATASET,
  name: constants.LI_DIMENSIONS_LOCATIONS,
});

declare({
  database: constants.LI_DIMENSIONS_DATABASE,
  schema: constants.LI_DIMENSIONS_DATASET,
  name: constants.LI_DIMENSIONS_ORGANIZATIONS,
});

declare({
  database: constants.LI_DIMENSIONS_DATABASE,
  schema: constants.LI_DIMENSIONS_DATASET,
  name: constants.LI_DIMENSIONS_TITLES,
});

declare({
  database: constants.DATABASE,
  schema: constants.DATASET,
  name: constants.LI_COMPANY_BY_CREATIVE,
});




