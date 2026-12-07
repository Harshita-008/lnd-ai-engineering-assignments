# Assignment 04 - AI University Helpdesk Agent

An Express backend with a LangChain agent that answers student questions using **one custom tool**,
`get_university_information`. The university facts come only from the tool (no Tavily, and no policies pasted into the prompt),
so if the data changes, the answers change too, with no retraining.

## Folder structure

```
04-university-helpdesk/
├── index.js
├── config/llm.js                   # ChatGoogle model
├── data/universityData.js          # fictional starter data
├── services/universityService.js   # plain JS lookup function (no AI)
├── tools/universityTool.js         # tool() + zod schema around the lookup
├── agent/helpdeskAgent.js          # createAgent with the tool
├── prompts/helpdeskPrompt.js       # agent rules (topic names only, not the policies)
├── routes/helpdeskRoutes.js        # POST /helpdesk/chat
├── controllers/helpdeskController.js
├── services/helpdeskService.js     # agent.invoke, logs, final text
├── utils/agentHelpers.js           # final text + tool call logs
├── utils/validate.js
├── scripts/testTools.js            # tests the lookup and the tool without AI
├── scripts/testRequests.js
├── logs/
└── screenshots/
```

## Setup and run

```bash
cd week-1/04-university-helpdesk
npm install
cp .env.example .env        # add your Gemini key (no Tavily key needed)
npm run test:tools          # tests the tool on its own, no API key used
npm start                   # http://localhost:3004
```

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Gemini API key |
| `GEMINI_MODEL` | model name, I used `gemini-3.5-flash-lite` |
| `PORT` | optional, default 3004 |

Tests: `npm run test:requests` or `node scripts/testRequests.js <number>`.

## The custom tool

| Name | Input | Output |
| --- | --- | --- |
| `get_university_information` | `{ topic: string }` (zod, min length 1) | `{"found":true,"topic":"fees","information":"..."}` or `{"found":false,"message":"No information found for ..."}` |

The lookup trims and lowercases the topic. It also accepts small variations like `"exams"`, `"library timings"` or `"  LIBRARY "`.
Every time the tool runs, it prints a line like:

```
[tool executed] get_university_information | topic: "fees" | found: true
```

## API

### `POST /helpdesk/chat`

```json
{ "prompt": "What happens if my attendance is 70%?" }
```

- `prompt`: required non-empty string, max 1000 characters.
- 200: `{ "response": "..." }`
- 400: invalid prompt or bad JSON. 502: model failed or empty answer. 404: unknown route.

## How it works

1. The controller validates the prompt and calls `helpdeskAgent.invoke()`.
2. The model only sees the tool's name, description and schema. It decides which topic(s) to ask for, and LangChain runs my callback on the server.
3. For questions with two topics (exams and fees), the agent calls the tool twice.
4. If the tool says not found, the agent says the information is not available and suggests contacting administration. It does not guess.
5. Only the final AI message text is sent to the client. The tool calls are printed in the terminal only.

## Test results

Full output: [logs/test-requests.log](logs/test-requests.log), terminal: [logs/server-terminal.log](logs/server-terminal.log)

| # | Prompt | Tool call(s) | Result | Screenshot |
| --- | --- | --- | --- | --- |
| 1 | Can I enter the library at 9 PM? | library | Yes, open 8 AM to 10 PM | [01](screenshots/01-library-at-9pm.png) |
| 2 | Till what time does the library stay open? (paraphrase) | library | 8 AM to 10 PM | [02](screenshots/02-library-closing-time-paraphrase.png) |
| 3 | When must I pay fees? | fees | December 5 | [03](screenshots/03-fees-deadline.png) |
| 4 | Is 70% attendance enough? | attendance | No, below the required 75% | [04](screenshots/04-attendance-70-percent.png) |
| 5 | When are exams and fees due? | examination + fees | Exams Dec 15, fees Dec 5 | [05](screenshots/05-exams-and-fees.png) |
| 6 | What is the hostel Wi-Fi password? | hostel (not found) | Information not available | [06](screenshots/06-hostel-wifi-not-found.png) |
| 7 | Am I guaranteed a scholarship with 9.2 CGPA? | scholarship | Eligible to apply, not guaranteed | [07](screenshots/07-scholarship-9.2-cgpa.png) |
| 8 | Empty prompt | none | 400 | [08](screenshots/08-empty-prompt-400.png) |

Tool execution logs: [server-terminal-1](screenshots/server-terminal-1.png), [server-terminal-2](screenshots/server-terminal-2.png)

Tool tested on its own (valid topic, unknown topic, wrong type rejected by zod): [tool-test.png](screenshots/tool-test.png)
