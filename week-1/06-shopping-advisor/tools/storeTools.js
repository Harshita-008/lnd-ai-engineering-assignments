import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { searchProduct, filterProducts, checkStock, calculateTotal } from "../services/productService.js";

function logTool(name, input, output) {
  console.log(`[tool executed] ${name} | input: ${JSON.stringify(input)} | output: ${JSON.stringify(output)}`);
}

export const searchProductTool = tool(
  async (input) => {
    const result = searchProduct(input.productName);
    logTool("search_product", input, result);
    return JSON.stringify(result);
  },
  {
    name: "search_product",
    description:
      "Looks up ONE product in our store by name and returns its store price (INR), RAM, category and stock. Use for questions about a specific product.",
    schema: z.object({
      productName: z.string().min(1).describe("Product name, for example 'MacBook Air' or 'ASUS Vivobook'"),
    }),
  }
);

export const filterProductsTool = tool(
  async (input) => {
    const result = filterProducts(input);
    logTool("filter_products", input, result);
    return JSON.stringify(result);
  },
  {
    name: "filter_products",
    description:
      "Lists store products in a category, optionally within a max price (inclusive) and with a minimum RAM. Returns stock for each product. Use for budget or requirement based questions.",
    schema: z.object({
      category: z.string().min(1).describe("Store category: 'laptop' or 'accessories'"),
      maxPrice: z.number().nonnegative().finite().optional().describe("Maximum price in INR (inclusive)"),
      minRamGB: z.number().positive().max(256).optional().describe("Minimum RAM in GB, for example 16"),
    }),
  }
);

export const checkStockTool = tool(
  async (input) => {
    const result = checkStock(input.productName);
    logTool("check_stock", input, result);
    return JSON.stringify(result);
  },
  {
    name: "check_stock",
    description: "Checks if a store product is available right now and how many units are in stock.",
    schema: z.object({
      productName: z.string().min(1).describe("Product name to check, for example 'Dell Inspiron'"),
    }),
  }
);

// bonus tool
export const calculateTotalTool = tool(
  async (input) => {
    const result = calculateTotal(input.items, input.budget);
    logTool("calculate_total", input, result);
    return JSON.stringify(result);
  },
  {
    name: "calculate_total",
    description:
      "Calculates the combined store price of selected products (with quantities) and checks it against an optional budget. Use it whenever you suggest more than one product together.",
    schema: z.object({
      items: z
        .array(
          z.object({
            productName: z.string().min(1).describe("Product name from the store"),
            quantity: z.number().int().positive().max(20).describe("How many units"),
          })
        )
        .min(1)
        .describe("Selected products"),
      budget: z.number().nonnegative().finite().optional().describe("User budget in INR"),
    }),
  }
);

export const storeTools = [searchProductTool, filterProductsTool, checkStockTool, calculateTotalTool];
