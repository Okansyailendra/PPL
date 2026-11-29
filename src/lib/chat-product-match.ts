export interface MatchableProduct {
  id: string;
  name: string;
  stock: number;
  price: number;
  cost_price?: number | null;
  unit?: string | null;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Picks the best-matching product from a seller's catalog for Chat AI commands.
 * Avoids PostgREST `.ilike().single()` failures when partial names match multiple items.
 */
export function findBestMatchingProduct<T extends MatchableProduct>(
  products: T[],
  rawQuery: string
): T | null {
  const query = normalizeText(rawQuery);
  if (!query || products.length === 0) return null;

  const queryTokens = query.split(' ').filter(Boolean);
  let bestProduct: T | null = null;
  let bestScore = -1;

  for (const product of products) {
    const nameNorm = normalizeText(product.name);
    if (!nameNorm) continue;

    let score = 0;
    if (nameNorm === query) {
      score = 1000;
    } else if (nameNorm.startsWith(`${query} `) || nameNorm.startsWith(query)) {
      score = 750 - Math.min(100, Math.abs(nameNorm.length - query.length));
    } else if (nameNorm.includes(query)) {
      score = 550 - Math.min(100, Math.abs(nameNorm.length - query.length));
    } else if (queryTokens.length > 0) {
      const nameTokens = new Set(nameNorm.split(' ').filter(Boolean));
      const matched = queryTokens.filter(
        (token) => nameTokens.has(token) || nameNorm.includes(token)
      ).length;

      const ratio = matched / queryTokens.length;
      if (ratio >= 0.6) {
        score = Math.round(350 * ratio) - Math.min(50, Math.abs(nameNorm.length - query.length));
      }
    }

    if (score <= 0) continue;

    // Slight preference for in-stock variants when partial names tie closely
    if (Number(product.stock) > 0) {
      score += 25;
    }

    if (score > bestScore) {
      bestScore = score;
      bestProduct = product;
    }
  }

  return bestProduct;
}
