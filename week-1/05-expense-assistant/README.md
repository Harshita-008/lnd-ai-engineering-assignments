# Assignment 05 - AI Smart Expense Assistant

An Express backend with a LangChain agent that answers questions about one month of expenses.
All the maths (totals, category totals, breakdown, remaining budget) is done in **JavaScript** inside 4 custom tools.
The LLM only picks the tools and explains the result, so the numbers are always the same.

## Folder structure

```
05-expense-assistant/
├── index.js
├── config/llm.js                 # ChatGoogle model
├── data/expenses.js              # starter expenses + monthly budget (INR)
├── services/expenseService.js    # all calculations (filter / reduce)
├── tools/expenseTools.js         # 4 required tools + bonus add_expense
├── agent/expenseAgent.js         # one agent with all tools
├── prompts/expensePrompt.js      # agent rules
├── routes/expenseRoutes.js       # POST /expenses/chat
├── controllers/expenseController.js
├── services/assistantService.js  # agent.invoke, logs, final text
├── utils/agentHelpers.js
├── utils/validate.js
├── scripts/testTools.js          # checks calculations + tools without AI
├── scripts/testRequests.js
├── logs/
└── screenshots/
```

## Setup and run

```bash
cd week-1/05-expense-assistant
npm install
cp .env.example .env        # add your Gemini key
npm run test:tools          # checks the numbers, no API key used
npm start                   # http://localhost:3005
```

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Gemini API key |
| `GEMINI_MODEL` | model name, I used `gemini-3.5-flash-lite` |
| `PORT` | optional, default 3005 |

Tests: `npm run test:requests` or `node scripts/testRequests.js <number>`.

## Tools

| Tool | Input (zod) | Output |
| --- | --- | --- |
| `get_total_expenses` | `{}` | `{"currency":"INR","total":13500,"numberOfExpenses":10}` |
| `get_category_expenses` | `{ category: string }` | category total, or `found: false` with the list of categories |
| `get_expense_breakdown` | `{}` | totals per category (highest first) + `highestCategories` |
| `get_budget_status` | `{ proposedAmount?: positive number }` | budget, total spent, remaining. With `proposedAmount` it also gives `remainingAfterPurchase`, `withinBudget`, `exceedsBudgetBy` |
| `add_expense` (bonus) | `{ category: string, amount: positive number }` | adds the expense only if the request allowed it |

I added the optional `proposedAmount` to `get_budget_status` (the guide allows this), so "can I spend X more?" is also calculated in JS.
The read-only tools never change the starter array.

Reference values (checked with `npm run test:tools`, see [tool-test.png](screenshots/tool-test.png)):

| Category | Amount (INR) |
| --- | ---: |
| Food | 2,200 |
| Travel | 1,800 |
| Shopping | 5,500 |
| Entertainment | 2,200 |
| Utilities | 1,800 |
| **Total** | **13,500** |
| **Remaining budget** | **6,500** |

## API

### `POST /expenses/chat`

```json
{ "prompt": "Where am I spending the most money and how much budget is left?" }
```

Real response:

```json
{ "response": "You are spending the most money on shopping, with a total of INR 5,500. Your remaining budget is INR 6,500." }
```

| Field | Rules |
| --- | --- |
| `prompt` | required non-empty string, max 1000 characters |
| `allowExpenseChanges` | **bonus**, optional boolean. Must be `true` for `add_expense` to change data |

Errors: **400** invalid input, **502** model failed / empty answer, **404** unknown route.

## Bonus: add_expense with permission

- The permission is **not** decided by the model. The controller reads `allowExpenseChanges` from the request and passes it to the tools through
  `agent.invoke(input, { configurable: { allowExpenseChanges } })`. The tool checks it before writing anything.
- The amount must be a positive, finite number (zod).
- The data is only in memory, so **added expenses reset when the server restarts**. The tool result also says this.

## Test results

Full output: [logs/test-requests.log](logs/test-requests.log), terminal: [logs/server-terminal.log](logs/server-terminal.log)

| # | Prompt | Tool(s) used | Result | Screenshot |
| --- | --- | --- | --- | --- |
| 1 | How much have I spent? | get_total_expenses | INR 13,500 | [01](screenshots/01-total-spent.png) |
| 2 | How much did I spend on food? | get_category_expenses | INR 2,200 | [02](screenshots/02-food-spending.png) |
| 3 | Which category is highest? | get_expense_breakdown | Shopping, INR 5,500 | [03](screenshots/03-highest-category.png) |
| 4 | How much budget remains? | get_budget_status | INR 6,500 | [04](screenshots/04-remaining-budget.png) |
| 5 | Can I spend another INR 8,000? | get_budget_status (proposedAmount 8000) | No, exceeds budget by INR 1,500 | [05](screenshots/05-spend-8000-more.png) |
| 6 | How can I reduce expenses? | get_expense_breakdown | Suggestions based on shopping, food, entertainment | [06](screenshots/06-reduce-expenses.png) |
| 7 | How much did I spend on rent? | get_category_expenses | No recorded expense for rent | [07](screenshots/07-unknown-category-rent.png) |
| 8 | Most spending + budget left (combined) | breakdown + budget status | Shopping INR 5,500, INR 6,500 left | [08](screenshots/08-combined-question.png) |
| 9 | Empty prompt | none | 400 | [09](screenshots/09-empty-prompt-400.png) |
| 10 | Bonus: add expense without permission | add_expense (blocked) | Not authorized, nothing added | [10](screenshots/10-bonus-add-without-permission.png) |
| 11 | Bonus: add expense with `allowExpenseChanges: true` | add_expense + get_total_expenses | Added, new total INR 14,000 | [11](screenshots/11-bonus-add-with-permission.png) |

Tool execution log: [screenshots/server-terminal.png](screenshots/server-terminal.png)
