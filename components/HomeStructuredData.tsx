/**
 * HomeStructuredData
 * Renders JSON-LD structured data for WebSite and Organization.
 * Extracted from `app/page.tsx` to keep the page small and focused.
 * Uses constants/utilities from `lib/structured-data` and `lib/env`.
 */

import { getBaseUrl } from "@/lib/env";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/structured-data";

export default function HomeStructuredData() {
  const baseUrl = getBaseUrl();
  const websiteSchema = generateWebSiteSchema(baseUrl);
  const organizationSchema = generateOrganizationSchema(baseUrl);

  return (
    <>
      <script
        type="application/ld+json"
        // Using JSON.stringify here is safe; the string is injected directly.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}
