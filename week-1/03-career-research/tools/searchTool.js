import "dotenv/config";
import { TavilySearch } from "@langchain/tavily";

if (!process.env.TAVILY_API_KEY) {
  throw new Error("TAVILY_API_KEY is missing in .env");
}

// tavily reads TAVILY_API_KEY from the environment by itself
export const searchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
  searchDepth: "basic",
});
