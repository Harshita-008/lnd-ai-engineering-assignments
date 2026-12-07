# L&D AI Engineering - Assignments

My solutions for the AI Engineering assignments. Each assignment is a separate Node.js + Express project with its own
`package.json`, `.env.example`, `README.md`, logs and screenshots.

## Week 1

| # | Assignment | Main concept | Endpoint | Port |
| --- | --- | --- | --- | --- |
| 01 | [AI Customer Support Assistant](week-1/01-customer-support) | Gemini SDK | `POST /support/reply` | 3001 |
| 02 | [AI Interview Feedback System](week-1/02-interview-evaluator) | LangChain `llm.invoke()` | `POST /interview/evaluate` | 3002 |
| 03 | [AI Career Research Assistant](week-1/03-career-research) | Agent + Tavily search | `POST /career/analyze` | 3003 |
| 04 | [AI University Helpdesk Agent](week-1/04-university-helpdesk) | Custom tool | `POST /helpdesk/chat` | 3004 |
| 05 | [AI Smart Expense Assistant](week-1/05-expense-assistant) | Multiple custom tools | `POST /expenses/chat` | 3005 |
| 06 | [AI Shopping Advisor Agent](week-1/06-shopping-advisor) | Custom tools + Tavily | `POST /shopping/chat` | 3006 |

All the optional bonus parts are also done (reference answer in 02, `weeksAvailable` in 03, `add_expense` with permission in 05, `calculate_total` in 06).

## Running any assignment

```bash
cd week-1/<assignment-folder>
npm install
cp .env.example .env     # add your own keys
npm start
npm run test:requests    # in another terminal, sends all the test requests
```

Tech used: Node.js, Express 5, `@google/genai`, `langchain`, `@langchain/google`, `@langchain/tavily`, `zod`, `dotenv`.

API keys are kept in `.env` files, which are in `.gitignore`. Only `.env.example` files with placeholders are committed.
