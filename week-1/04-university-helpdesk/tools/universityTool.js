import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { getUniversityInformation } from "../services/universityService.js";

export const universityInfoTool = tool(
  async ({ topic }) => {
    const result = getUniversityInformation(topic);
    console.log(`[tool executed] get_university_information | topic: "${topic}" | found: ${result.found}`);
    return JSON.stringify(result);
  },
  {
    name: "get_university_information",
    description:
      "Gets the official university policy for one topic. Available topics: attendance, examination, fees, library, assignments, scholarship. Call it once per topic.",
    schema: z.object({
      topic: z
        .string()
        .min(1)
        .describe("One university topic, for example 'attendance', 'fees' or 'library'"),
    }),
  }
);
