// Shared ordering logic for the product catalog. Categories, and the products within
// each category, can be manually reordered in the admin dashboard (drag-and-drop),
// with the chosen order persisted to settings/catalogOrder in Firestore. Both the
// admin listing and the public catalog page use these helpers so the arrangement is
// identical. Anything not yet present in a saved order (a new category or product)
// sorts after the ordered items, alphabetically among themselves.

// Previous hardcoded category order, kept as the default until an admin explicitly
// reorders categories in the dashboard — so the catalog doesn't jump to plain
// alphabetical order before anyone has touched settings/catalogOrder.
export const DEFAULT_CATEGORY_ORDER = [
  'AIRFLOW® Prophylaxis Systems',
  'AIRFLOW® Handpieces',
  'AIRFLOW® POWDER',
  'PIEZON®',
  'PIEZON® Handpieces',
  'PIEZON® Instrument',
  'Scalers & Polishers',
  'Accessories',
]

export const sortCategories = (categoryNames, order = []) => {
  const effectiveOrder = order.length ? order : DEFAULT_CATEGORY_ORDER
  return [...categoryNames].sort((a, b) => {
    const ai = effectiveOrder.indexOf(a)
    const bi = effectiveOrder.indexOf(b)
    if (ai === -1 && bi === -1) return a.localeCompare(b)
    if (ai === -1) return 1
    if (bi === -1) return -1
    return ai - bi
  })
}

export const sortProducts = (products, order = []) => {
  return [...products].sort((a, b) => {
    const ai = order.indexOf(a.firestoreId ?? a.id)
    const bi = order.indexOf(b.firestoreId ?? b.id)
    if (ai === -1 && bi === -1) return (a.name ?? '').localeCompare(b.name ?? '')
    if (ai === -1) return 1
    if (bi === -1) return -1
    return ai - bi
  })
}
