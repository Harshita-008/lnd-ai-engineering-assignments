// checks the calculations and tools directly, no AI and no API key needed
import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus,
} from "../services/expenseService.js";
import { categoryExpensesTool, budgetStatusTool, addExpenseTool } from "../tools/expenseTools.js";

const show = (label, value) => console.log(label, JSON.stringify(value));

console.log("--- 1. Business functions (compare with the reference table) ---");
show("Total:", getTotalExpenses());
show("Food:", getCategoryExpenses("food"));
show("'  Shopping ':", getCategoryExpenses("  Shopping "));
show("Rent (unknown):", getCategoryExpenses("rent"));
show("Breakdown:", getExpenseBreakdown());
show("Budget:", getBudgetStatus());
show("Budget with 8000 purchase:", getBudgetStatus(8000));
show("Budget with 5000 purchase:", getBudgetStatus(5000));

console.log("\n--- 2. Tools ---");
console.log(await categoryExpensesTool.invoke({ category: "travel" }));
console.log(await budgetStatusTool.invoke({}));

console.log("\n--- 3. Invalid tool inputs (should fail Zod validation) ---");
for (const [t, input] of [
  [categoryExpensesTool, { category: 42 }],
  [budgetStatusTool, { proposedAmount: -500 }],
]) {
  try {
    await t.invoke(input);
  } catch (err) {
    console.log(`${t.name} ${JSON.stringify(input)} -> ${err.message.split("\n")[0]}`);
  }
}

console.log("\n--- 4. Bonus add_expense permission check ---");
console.log("Without permission:", await addExpenseTool.invoke({ category: "food", amount: 300 }));
console.log(
  "With permission:",
  await addExpenseTool.invoke({ category: "food", amount: 300 }, { configurable: { allowExpenseChanges: true } })
);
show("Total after adding:", getTotalExpenses());
