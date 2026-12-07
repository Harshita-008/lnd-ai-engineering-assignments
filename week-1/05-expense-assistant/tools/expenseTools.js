import { tool } from "@langchain/core/tools";
import { z } from "zod";
import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus,
  addExpense,
} from "../services/expenseService.js";

function logTool(name, input, output) {
  console.log(`[tool executed] ${name} | input: ${JSON.stringify(input)} | output: ${JSON.stringify(output)}`);
}

export const totalExpensesTool = tool(
  async (input) => {
    const result = getTotalExpenses();
    logTool("get_total_expenses", input, result);
    return JSON.stringify(result);
  },
  {
    name: "get_total_expenses",
    description: "Returns the total amount spent this month (INR) across all categories.",
    schema: z.object({}),
  }
);

export const categoryExpensesTool = tool(
  async (input) => {
    const result = getCategoryExpenses(input.category);
    logTool("get_category_expenses", input, result);
    return JSON.stringify(result);
  },
  {
    name: "get_category_expenses",
    description:
      "Returns how much was spent on one category (INR). Use for questions about a single category like food or travel. Says not found if the category has no records.",
    schema: z.object({
      category: z.string().min(1).describe("Expense category, for example 'food', 'travel' or 'shopping'"),
    }),
  }
);

export const expenseBreakdownTool = tool(
  async (input) => {
    const result = getExpenseBreakdown();
    logTool("get_expense_breakdown", input, result);
    return JSON.stringify(result);
  },
  {
    name: "get_expense_breakdown",
    description:
      "Returns spending grouped by category (sorted highest first) and the highest category. Use it to compare categories or to give saving suggestions.",
    schema: z.object({}),
  }
);

export const budgetStatusTool = tool(
  async (input) => {
    const result = getBudgetStatus(input.proposedAmount);
    logTool("get_budget_status", input, result);
    return JSON.stringify(result);
  },
  {
    name: "get_budget_status",
    description:
      "Returns the monthly budget, total spent and remaining balance (INR). If the user wants to know if they can afford a new purchase, pass its amount as proposedAmount to get the exact result.",
    schema: z.object({
      proposedAmount: z
        .number()
        .positive()
        .finite()
        .optional()
        .describe("Optional amount of a planned purchase in INR"),
    }),
  }
);

// bonus tool, it changes data so it needs permission from the request (not from the LLM)
export const addExpenseTool = tool(
  async (input, config) => {
    const allowed = config?.configurable?.allowExpenseChanges === true;

    if (!allowed) {
      const result = {
        added: false,
        message: "Not authorized. The user must send allowExpenseChanges: true with the request to add expenses.",
      };
      logTool("add_expense", input, result);
      return JSON.stringify(result);
    }

    const expense = addExpense(input.category, input.amount);
    const result = {
      added: true,
      expense,
      note: "Saved in memory only. It will reset when the server restarts.",
    };
    logTool("add_expense", input, result);
    return JSON.stringify(result);
  },
  {
    name: "add_expense",
    description:
      "Adds a new expense. Only use it when the user clearly asks to add or record an expense.",
    schema: z.object({
      category: z.string().min(1).describe("Expense category, for example 'food'"),
      amount: z.number().positive().finite().describe("Amount in INR, must be more than 0"),
    }),
  }
);

export const expenseTools = [
  totalExpensesTool,
  categoryExpensesTool,
  expenseBreakdownTool,
  budgetStatusTool,
  addExpenseTool,
];
