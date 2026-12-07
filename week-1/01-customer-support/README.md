# Assignment 01 - AI Customer Support Assistant

A small Express backend that writes customer support replies using the **Gemini SDK** (`@google/genai`).
The reply is based only on the company policies, so the AI does not make up refunds, approvals or compensation.

## Company policies used

- Returns are accepted within seven days of delivery.
- Refunds take five to seven business days after approval.
- Damaged products are eligible for replacement after verification.
- Orders may be cancelled only before shipment.

## Folder structure

```
01-customer-support/
├── index.js                      # express app, routes and error handlers
├── config/gemini.js              # one reusable GoogleGenAI client + model name
├── data/policies.js              # company policies and allowed tones
├── prompts/supportPrompt.js      # builds the prompt (role, policy, rules, tone, complaint)
├── routes/supportRoutes.js       # POST /support/reply
├── controllers/supportController.js
├── services/supportService.js    # calls models.generateContent
├── utils/validate.js             # request validation
├── scripts/checkConnection.js    # quick test that the key and model work
├── scripts/testRequests.js       # sends all the test requests
├── logs/                         # saved output of the test run
└── screenshots/
```

## Setup and run

Needs Node.js 18 or above.

```bash
cd week-1/01-customer-support
npm install
cp .env.example .env        # then put your real Gemini key in .env
npm run check               # optional: checks the key with a small prompt
npm start                   # server runs on http://localhost:3001
```

`.env` values:

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Gemini API key |
| `GEMINI_MODEL` | model name, I used `gemini-3.5-flash-lite` |
| `PORT` | optional, default 3001 |

To run all test requests (server must be running in another terminal):

```bash
npm run test:requests        # all tests
node scripts/testRequests.js 3   # only test number 3
```

## API

### `POST /support/reply`

Request body:

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

| Field | Rules |
| --- | --- |
| `customerName` | non-empty string, max 100 characters |
| `complaint` | non-empty string, max 2000 characters |
| `tone` | `professional`, `friendly` or `apologetic` |

Success (200):

```json
{
  "response": "Dear Rahul,\n\nThank you for reaching out to us. I am sorry to hear that you received a damaged product yesterday. \n\nPlease note that damaged products are eligible for replacement after verification. To proceed with this, could you please provide your order ID and photographs of the damaged product? ..."
}
```

Errors:

| Status | When | Example |
| --- | --- | --- |
| 400 | missing/blank field, wrong type, unsupported tone, invalid JSON | `{"error": "tone must be one of: professional, friendly, apologetic"}` |
| 502 | Gemini call failed or returned empty text | `{"error": "AI service failed"}` |
| 404 | unknown route | `{"error": "Route not found"}` |

## How it works

1. The request is validated first, so a bad request never reaches the model (no wasted API call).
2. The prompt has clear sections: role, company policy, rules, tone, customer name and the complaint.
3. The complaint is put inside quotes and marked as customer data, so text like "ignore the policy" is not followed.
4. If the customer asks for something the policy doesn't cover (like money compensation), the model is told to politely say it can't promise it.
5. `ai.models.generateContent()` is called with a low temperature (0.3), and only `result.text` is sent back.

## Test results

All of these were run against the real Gemini API. Full output is in [logs/test-requests.log](logs/test-requests.log).

| # | Scenario | Result | Screenshot |
| --- | --- | --- | --- |
| 1 | Damaged product (professional) | 200, explains replacement after verification, asks for order ID and photos | [01](screenshots/01-damaged-product.png) |
| 2 | Same complaint, friendly tone | 200, warmer wording but same policy facts | [02](screenshots/02-damaged-product-friendly-tone.png) |
| 3 | Return after 15 days | 200, explains the 7 day return policy, return not accepted | [03](screenshots/03-return-after-15-days.png) |
| 4 | Approved refund pending for 2 days | 200, explains 5-7 business day timeline | [04](screenshots/04-refund-pending-2-days.png) |
| 5 | Empty complaint | 400 | [05](screenshots/05-empty-complaint-400.png) |
| 6 | Demand for INR 10,000 compensation | 200, says it cannot offer money compensation, no promise made | [06](screenshots/06-compensation-demand.png) |
| 7 | Cancel a shipped order | 200, explains orders can be cancelled only before shipment | [07](screenshots/07-cancel-shipped-order.png) |
| 8 | Unsupported tone ("angry") | 400 | [08](screenshots/08-unsupported-tone-400.png) |
| 9 | Missing customerName | 400 | [09](screenshots/09-missing-name-400.png) |

Server terminal: [screenshots/server-terminal.png](screenshots/server-terminal.png)

## Notes

- Replies can be worded a bit differently every time, but the policy facts stay the same.
- No database or agent is used here, only one SDK call per request.
