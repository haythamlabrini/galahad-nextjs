/**
 * Centralized type exports
 * Single import point for all shared types
 */

// Blog types
export type {
  PostFrontmatter,
  PostData,
  SortOption,
  TagWithCount,
  PostParams,
  BlogFilters,
} from "./blog";

// Utility types
export type {
  DeepPartial,
  DeepRequired,
  DeepReadonly,
  ValueOf,
  RequireAtLeastOne,
  RequireExactlyOne,
  PartialBy,
  RequiredBy,
  ObjectKeys,
  Entries,
  Nullable,
  Maybe,
  NonNullish,
  Awaited,
  JSONPrimitive,
  JSONValue,
  JSONObject,
  JSONArray,
} from "./utils";

// Schema types
export type {
  BaseSchema,
  ListItem,
  ItemListSchema,
  BreadcrumbItem,
  BreadcrumbListSchema,
  PersonSchema,
  ProfilePageSchema,
  SearchAction,
  WebSiteSchema,
  CollectionPageSchema,
} from "./schema";
