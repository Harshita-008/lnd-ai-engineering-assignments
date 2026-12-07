import "dotenv/config";
import { TavilySearch } from "@langchain/tavily";

if (!process.env.TAVILY_API_KEY) {
  throw new Error("TAVILY_API_KEY is missing in .env");
}

// external web search, only for online prices and specs (it can't know our stock)
export const searchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
  searchDepth: "basic",
});
