/** Create a short unique id for list items in the CMS. */
export function createItemId(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
