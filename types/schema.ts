/**
 * Schema.org structured data types
 * Type-safe representations of Schema.org JSON-LD structures
 */

/**
 * Base schema type with @context and @type
 */
export interface BaseSchema {
  readonly "@context": string;
  readonly "@type": string;
}

/**
 * ListItem for ItemList schema
 */
export interface ListItem {
  readonly "@type": "ListItem";
  readonly position: number;
  readonly url?: string;
  readonly name: string;
  readonly item?: string;
}

/**
 * ItemList schema for blog listings
 */
export interface ItemListSchema extends BaseSchema {
  readonly "@type": "ItemList";
  readonly itemListElement: readonly ListItem[];
}

/**
 * BreadcrumbList item
 */
export interface BreadcrumbItem {
  readonly name: string;
  readonly url: string;
}

/**
 * BreadcrumbList schema
 */
export interface BreadcrumbListSchema extends BaseSchema {
  readonly "@type": "BreadcrumbList";
  readonly itemListElement: readonly ListItem[];
}

/**
 * Person schema
 */
export interface PersonSchema {
  readonly "@context"?: string;
  readonly "@type": "Person";
  readonly name: string;
  readonly url: string;
  readonly sameAs?: readonly string[];
  readonly jobTitle?: string;
  readonly description?: string;
  readonly knowsAbout?: readonly string[];
}

/**
 * Organization/ProfilePage schema
 */
export interface ProfilePageSchema extends BaseSchema {
  readonly "@type": "ProfilePage";
  readonly mainEntity: PersonSchema;
}

/**
 * SearchAction for WebSite schema
 */
export interface SearchAction {
  readonly "@type": "SearchAction";
  readonly target: {
    readonly "@type": "EntryPoint";
    readonly urlTemplate: string;
  };
  readonly "query-input": string;
}

/**
 * WebSite schema
 */
export interface WebSiteSchema extends BaseSchema {
  readonly "@type": "WebSite";
  readonly name: string;
  readonly url: string;
  readonly description?: string;
  readonly potentialAction?: SearchAction;
}

/**
 * CollectionPage schema
 */
export interface CollectionPageSchema extends BaseSchema {
  readonly "@type": "CollectionPage";
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly mainEntity: ItemListSchema;
}
