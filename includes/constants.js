const PROJECT_PREFIX = dataform.projectConfig.vars.project_prefix;

const PREP_DATASET = `${PROJECT_PREFIX}_linkedin_data_prep`;
const REPORT_DATASET = `${PROJECT_PREFIX}_linkedin_report`;
const DATABASE = 'holini-2414'; --change it to your database name
const DATASET = `${PROJECT_PREFIX}`;
const CAMPAIGN_RAW = 'linkedin_ad_analytics_by_campaign_raw';
const CREATIVE_RAW = 'linkedin_ad_analytics_by_creative_raw';
const DEVICE_RAW = 'linkedin_ad_analytics_by_impression_device_raw';
const MEMBER_COMPANY_RAW = 'linkedin_ad_analytics_by_member_company_raw';
const MEMBER_COUNTRY_RAW = 'linkedin_ad_analytics_by_member_country_raw';
const MEMBER_INDUSTRY_RAW = 'linkedin_ad_analytics_by_member_industry_raw';
const MEMBER_JOB_TITLE_RAW = 'linkedin_ad_analytics_by_member_job_title_raw';
const MEMBER_REGION_RAW = 'linkedin_ad_analytics_by_member_region_raw';
const PIVOTS_CAMPAIGN_CREATIVE_CONVERSION_RAW = 'linkedin_ad_statistics_campaign_creative_conversion_raw';
const PIVOTS_CAMPAIGN_CREATIVE_RAW = 'linkedin_ad_statistics_campaign_creative_raw';
const LOOKUP_CAMPAIGN = 'linkedin_ad_campaign_lookup';
const LOOKUP_CONVERSION = 'linkedin_ad_conversion_lookup';
const LOOKUP_CREATIVE = 'linkedin_ad_creative_lookup';
const LI_DIMENSIONS_DATABASE = 'holini-linkedin-api';
const LI_DIMENSIONS_DATASET = 'linkedin_dimensions';
const LI_DIMENSIONS_INDUSTRIES = 'industries';
const LI_DIMENSIONS_LOCATIONS = 'locations';
const LI_DIMENSIONS_ORGANIZATIONS = 'organizations';
const LI_DIMENSIONS_TITLES = 'titles';
const LI_COMPANY_BY_CREATIVE = 'linkedin_ad_analytics_by_creative_by_company_raw';
module.exports = {
    PREP_DATASET,
    REPORT_DATASET,
    DATABASE,
    DATASET,
    CAMPAIGN_RAW,
    CREATIVE_RAW,
    DEVICE_RAW,
    MEMBER_COMPANY_RAW,
    MEMBER_COUNTRY_RAW,
    MEMBER_INDUSTRY_RAW,
    MEMBER_JOB_TITLE_RAW,
    MEMBER_REGION_RAW,
    PIVOTS_CAMPAIGN_CREATIVE_CONVERSION_RAW,
    PIVOTS_CAMPAIGN_CREATIVE_RAW,
    LOOKUP_CAMPAIGN,
    LOOKUP_CONVERSION,
    LOOKUP_CREATIVE,
    LI_DIMENSIONS_DATABASE,
    LI_DIMENSIONS_DATASET,
    LI_DIMENSIONS_INDUSTRIES,
    LI_DIMENSIONS_LOCATIONS,
    LI_DIMENSIONS_ORGANIZATIONS,
    LI_DIMENSIONS_TITLES,
    LI_COMPANY_BY_CREATIVE
}