# LinkedIn Dataform Template

This Dataform project serves as a template for transforming raw LinkedIn Ads data into reporting-ready tables. It is designed to be reusable across different clients or projects by using dynamic configuration.

## 🚀 Getting Started

### 1. Prerequisites
Ensure the following raw tables exist in your BigQuery project (defined in `includes/constants.js`):
- `linkedin_ad_analytics_by_campaign_raw`
- `linkedin_ad_analytics_by_creative_raw`
- `linkedin_ad_conversion_lookup`
- ... (and other raw sources)

### 2. Configuration
This project uses a **Project Prefix** to dynamically name your output datasets.

1.  Open `dataform.json`.
2.  Update the `project_prefix` variable in the `vars` section:
    ```json
    "vars": {
      "project_prefix": "your_client_name"
    }
    ```
    *Example*: If you set `project_prefix` to `acme`, the output datasets will be:
    *   `acme_linkedin_data_prep` (Intermediate tables)
    *   `acme_linkedin_report` (Final reports)

### 3. Running the Pipeline
Run the following command to compile and execute the pipeline:
```bash
dataform run
```
*Note*: Dataform will automatically create the datasets if they do not exist.

## 📂 Project Structure

*   `definitions/sources`: Declarations of raw tables.
*   `definitions/dictionary`: Intermediate tables (cleaning and de-duplication).
*   `definitions/reports`: Final output tables for reporting.
*   `includes/constants.js`: Centralized management of table names and schema logic.

## 📝 Key Features
*   **Dynamic Pivoting**: The `report_camp_creatives_conv` report automatically detects new conversion types and pivots them into columns.
*   **Dynamic Schemas**: Easily switch between environments or clients by changing a single variable.