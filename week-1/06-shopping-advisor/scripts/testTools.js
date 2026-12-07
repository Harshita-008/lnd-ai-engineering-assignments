// checks the store logic and tools directly, no AI and no API key needed
import { searchProduct, filterProducts, checkStock, calculateTotal } from "../services/productService.js";
import { filterProductsTool, calculateTotalTool } from "../tools/storeTools.js";

const show = (label, value) => console.log(label, JSON.stringify(value));

console.log("--- 1. search_product ---");
show("MacBook Air:", searchProduct("MacBook Air"));
show("'vivobook':", searchProduct("vivobook"));
show("iPhone (unknown):", searchProduct("iPhone"));

console.log("\n--- 2. filter_products ---");
show("laptops <= 60000:", filterProducts({ category: "laptop", maxPrice: 60000 }).products.map((p) => p.name));
show("laptops <= 55000 (equal price included):", filterProducts({ category: "laptop", maxPrice: 55000 }).products.map((p) => p.name));
show("laptops <= 60000 with 16GB:", filterProducts({ category: "Laptops", maxPrice: 60000, minRamGB: 16 }).products);
show("laptops with 32GB:", filterProducts({ category: "laptop", minRamGB: 32 }));
show("accessories with 8GB RAM:", filterProducts({ category: "accessories", minRamGB: 8 }).count);

console.log("\n--- 3. check_stock ---");
show("Dell Inspiron:", checkStock("Dell Inspiron"));
show("Logitech Mouse:", checkStock("logitech mouse"));

console.log("\n--- 4. Bonus calculate_total ---");
show(
  "IdeaPad + Mouse + Keyboard, budget 60000:",
  calculateTotal(
    [
      { productName: "Lenovo IdeaPad", quantity: 1 },
      { productName: "Logitech Mouse", quantity: 1 },
      { productName: "Mechanical Keyboard", quantity: 1 },
    ],
    60000
  )
);
show("ASUS Vivobook + Keyboard, budget 58000:", calculateTotal(
  [{ productName: "ASUS Vivobook", quantity: 1 }, { productName: "Mechanical Keyboard", quantity: 1 }],
  58000
));

console.log("\n--- 5. Invalid tool inputs (should fail Zod validation) ---");
for (const [t, input] of [
  [filterProductsTool, { category: "laptop", maxPrice: -100 }],
  [filterProductsTool, { category: "laptop", minRamGB: "16GB" }],
  [calculateTotalTool, { items: [{ productName: "MacBook Air", quantity: 0 }] }],
]) {
  try {
    await t.invoke(input);
  } catch (err) {
    console.log(`${t.name} ${JSON.stringify(input)} -> ${err.message.split("\n")[0]}`);
  }
}
