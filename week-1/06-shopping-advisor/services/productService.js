import { products, currency } from "../data/products.js";

// plain JS business logic, no AI here

function normalize(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

// "16GB" -> 16, missing ram (accessories) -> null
export function parseRamGB(ram) {
  if (typeof ram !== "string") return null;
  const number = parseInt(ram, 10);
  return Number.isNaN(number) ? null : number;
}

// adds the fields the agent needs to every product
function toResult(product) {
  return {
    name: product.name,
    category: product.category,
    price: product.price,
    currency,
    ram: product.ram ?? "not applicable",
    stock: product.stock,
    inStock: product.stock > 0,
  };
}

// exact name first, then partial match like "vivobook" or "macbook"
function findProducts(productName) {
  const name = normalize(productName);
  const exact = products.filter((p) => normalize(p.name) === name);
  if (exact.length) return exact;
  return products.filter((p) => normalize(p.name).includes(name) || name.includes(normalize(p.name)));
}

export function searchProduct(productName) {
  const matches = findProducts(productName);

  if (matches.length === 0) {
    return { found: false, message: `"${productName}" is not in our store catalogue.` };
  }
  if (matches.length > 1) {
    return {
      found: false,
      message: `"${productName}" matches more than one product, please be more specific.`,
      possibleMatches: matches.map((p) => p.name),
    };
  }
  return { found: true, product: toResult(matches[0]) };
}

export function filterProducts({ category, maxPrice, minRamGB }) {
  // "Laptops" and "laptop" should both work
  const wanted = normalize(category).replace(/s$/, "");

  const matches = products.filter((p) => {
    const sameCategory = p.category.replace(/s$/, "") === wanted;
    const inBudget = maxPrice === undefined || p.price <= maxPrice; // inclusive
    const ram = parseRamGB(p.ram);
    const enoughRam = minRamGB === undefined || (ram !== null && ram >= minRamGB);
    return sameCategory && inBudget && enoughRam;
  });

  if (matches.length === 0) {
    const categories = [...new Set(products.map((p) => p.category))];
    return {
      count: 0,
      products: [],
      message: `No products found for these filters. Store categories: ${categories.join(", ")}.`,
    };
  }

  return {
    count: matches.length,
    products: matches.map(toResult),
    note: "Products with inStock false are out of stock and cannot be bought right now.",
  };
}

export function checkStock(productName) {
  const result = searchProduct(productName);
  if (!result.found) return result;

  const { name, stock, inStock } = result.product;
  return { found: true, name, stock, available: inStock };
}

// bonus: total price of selected products, checked against a budget
export function calculateTotal(items, budget) {
  const lines = [];

  for (const item of items) {
    const result = searchProduct(item.productName);
    if (!result.found) {
      return { ok: false, message: result.message, possibleMatches: result.possibleMatches };
    }
    const p = result.product;
    lines.push({
      name: p.name,
      unitPrice: p.price,
      quantity: item.quantity,
      lineTotal: p.price * item.quantity,
      enoughStock: p.stock >= item.quantity,
    });
  }

  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const summary = { ok: true, currency, items: lines, total };

  if (budget !== undefined) {
    summary.budget = budget;
    summary.withinBudget = total <= budget;
    summary.difference = budget - total; // negative means over budget
  }
  return summary;
}
