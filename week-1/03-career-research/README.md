# Assignment 03 - AI Career Research Assistant

An Express backend with a LangChain agent (`createAgent`) that uses **Tavily Search** to find current job requirements.
It compares them with the student's skills and gives a learning roadmap with sources.

The answer has these sections:
1. Current market requirements (from search)
2. Existing strengths
3. Skill gaps and priorities
4. Learning roadmap (4 weeks by default)
5. Project recommendations
6. Sources (only URLs that Tavily actually returned)

## Folder structure

```
03-career-research/
├── index.js
├── config/llm.js                 # ChatGoogle model
├── tools/searchTool.js           # TavilySearch (maxResults 5, topic general, searchDepth basic)
├── agent/careerAgent.js          # createAgent with the model + tavily tool
├── prompts/careerPrompt.js       # agent instructions + builds the profile message
├── routes/careerRoutes.js        # POST /career/analyze
├── controllers/careerController.js
├── services/careerService.js     # agent.invoke, logs, final text
├── utils/agentHelpers.js         # final text, tool logs, search check, source link check
├── utils/validate.js
├── scripts/testRequests.js
├── logs/
└── screenshots/
```

## Setup and run

```bash
cd week-1/03-career-research
npm install
cp .env.example .env        # add Gemini and Tavily keys
npm start                   # http://localhost:3003
```

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Gemini API key |
| `GEMINI_MODEL` | model name, I used `gemini-3.5-flash-lite` |
| `TAVILY_API_KEY` | Tavily key from app.tavily.com |
| `PORT` | optional, default 3003 |

Tests: `npm run test:requests` or `node scripts/testRequests.js <number>`.

## API

### `POST /career/analyze`

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India",
  "weeksAvailable": 6
}
```

| Field | Rules |
| --- | --- |
| `targetRole`, `experienceLevel`, `location` | required non-empty strings (max 100 chars) |
| `currentSkills` | required array of non-empty strings. An empty array `[]` is allowed (beginner) |
| `weeksAvailable` | **bonus**, optional whole number from 1 to 12, default 4 |

Success (200): `{ "response": "### 1. Current Market Requirements (from search)\n..." }`. See the screenshots for full answers.

Errors:

| Status | When |
| --- | --- |
| 400 | missing/invalid field, `currentSkills` not an array of strings, bad `weeksAvailable`, invalid JSON |
| 502 | web search failed (no real search results): `{"error": "Web search failed, so current job requirements could not be researched. Please try again later."}` |
| 502 | model call failed or empty answer: `{"error": "AI service failed"}` |

## How it works

- The agent instructions say market claims must come from `tavily_search`. The agent searches using the role and location (and can search again if the results are weak).
- The search results and the student profile are treated as data, not instructions.
- Only the final AI message text is returned. Tool calls and raw search results are only printed in the server terminal.
- **Grounding checks in code** (not just in the prompt):
  - If no Tavily search returned results (API down, wrong key etc.), the API returns a 502 with a clear message. That way it never sends market claims that are not backed by search.
  - Every link in the answer is compared with the URLs Tavily returned. The terminal prints `[source check] 5/5 links in the answer came from search results`.

## Test results

Full output: [logs/test-requests.log](logs/test-requests.log), terminal logs: [logs/server-terminal.log](logs/server-terminal.log)

| # | Scenario | Result | Screenshot |
| --- | --- | --- | --- |
| 1 | Frontend role, React skills (India) | 200, frontend roadmap (TypeScript, Next.js, Tailwind gaps) | [01](screenshots/01-frontend-react.png) |
| 2 | Backend role, Node.js skills (India) | 200, backend roadmap (auth, Git, API testing, deployment gaps) | [02](screenshots/02-backend-nodejs.png) |
| 3 | AI Engineer, no skills (`[]`) | 200, beginner plan starting from Python basics | [03](screenshots/03-ai-engineer-no-skills.png) |
| 4 | Different location (Berlin, Germany) | 200, searched Berlin jobs, sources from stepstone.de etc. | [04](screenshots/04-different-location-berlin.png) |
| 5 | Bonus: `weeksAvailable: 6` | 200, 6 week roadmap | [05](screenshots/05-bonus-weeks-available.png) |
| 6 | Missing target role | 400 | [06](screenshots/06-missing-target-role-400.png) |
| 7 | `currentSkills` sent as a string | 400 | [07](screenshots/07-skills-not-array-400.png) |
| 8 | Search failure (server started with an invalid Tavily key) | 502 with clear error, no invented data | [08](screenshots/08-search-failure.png) |

Tool execution logs (tavily calls, returned URLs and source check):
[server-terminal-1](screenshots/server-terminal-1.png), [server-terminal-2](screenshots/server-terminal-2.png), [server-terminal-3](screenshots/server-terminal-3.png), [search failure](screenshots/server-terminal-search-failure.png)

To repeat the search failure test I started a second server with a wrong key (dotenv does not overwrite a variable that is already set):

```powershell
$env:TAVILY_API_KEY="invalid"; $env:PORT=3013; node index.js
# in another terminal
$env:PORT=3013; node scripts/testRequests.js 2
```

(The big `Response { status: 401 ... }` block in that terminal is printed by the Tavily library itself.)

## Notes

- A few search results don't represent the whole job market, and the prompt tells the model not to over-generalise.
- Answers and sources change between runs because search results change.
