import { expenses, monthlyBudget, currency } from "../data/expenses.js";

// all the maths happens here in JS, not in the LLM

function normalize(text) {
  return text.trim().toLowerCase();
}

export function getTotalExpenses() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  return { currency, total, numberOfExpenses: expenses.length };
}

export function getCategoryExpenses(category) {
  const name = normalize(category);
  const items = expenses.filter((e) => e.category === name);

  if (items.length === 0) {
    return {
      found: false,
      category: name,
      message: `No expenses recorded for category "${name}".`,
      availableCategories: getCategories(),
    };
  }

  const total = items.reduce((sum, e) => sum + e.amount, 0);
  return { found: true, currency, category: name, total, numberOfExpenses: items.length };
}

export function getExpenseBreakdown() {
  // add up amounts per category
  const totals = {};
  for (const e of expenses) {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  }

  const breakdown = Object.entries(totals)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);

  const highest = breakdown.length ? breakdown[0].total : 0;

  return {
    currency,
    breakdown,
    // a list because two categories can tie for the top spot
    highestCategories: breakdown.filter((b) => b.total === highest).map((b) => b.category),
    total: getTotalExpenses().total,
  };
}

export function getBudgetStatus(proposedAmount) {
  const totalSpent = getTotalExpenses().total;
  const remaining = monthlyBudget - totalSpent;
  const status = { currency, monthlyBudget, totalSpent, remaining };

  // optional: check if a new purchase fits in the remaining budget
  if (proposedAmount !== undefined) {
    status.proposedAmount = proposedAmount;
    status.remainingAfterPurchase = remaining - proposedAmount;
    status.withinBudget = proposedAmount <= remaining;
    status.exceedsBudgetBy = Math.max(0, proposedAmount - remaining);
  }

  return status;
}

// bonus: changes only live in memory and reset when the server restarts
export function addExpense(category, amount) {
  const newExpense = {
    id: expenses.length ? Math.max(...expenses.map((e) => e.id)) + 1 : 1,
    category: normalize(category),
    amount,
  };
  expenses.push(newExpense);
  return newExpense;
}

function getCategories() {
  return [...new Set(expenses.map((e) => e.category))];
}
