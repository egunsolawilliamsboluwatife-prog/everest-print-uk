import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize the server-side Gemini client with proper user agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

function cleanJsonString(str: string): string {
  // Strip markdown code fences if present
  let cleaned = str.replace(/^\s*```(?:json)?/gi, "").replace(/```\s*$/gi, "");
  cleaned = cleaned.trim();
  
  // Remove trailing commas in arrays/objects
  cleaned = cleaned.replace(/,\s*(?=[\]}])/g, "");
  
  return cleaned;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { businessName, businessType, style } = body;

    if (!businessName) {
      return NextResponse.json(
        { error: "Business name is required." },
        { status: 400 }
      );
    }

    const prompt = `You are a high-end brand strategist and creative director for Everest Print UK, an elite maker of 3D, LED, and illuminated shop signs.
We are designing a physical high-end shopfront sign for a business.
Business Name: "${businessName}"
Business/Industry Type: "${businessType || "General Small Business"}"
Theme Style requested: "${style || "Luxury Masterpiece"}"

Your objective is to generate exactly 4 ultra-premium, short slogans or subtext options (maximum 3-4 words each) designed to go beautifully underneath or alongside their main 3D illuminated business name on a busy high street. 
Keep them extremely concise because they need to be fabricated in metal or acrylic lettering.
Also give exactly 2 creative design recommendations regarding material finishes (such as brushed gold, matte anthracite, polished chrome, edge-lit ruby LED, neon halo glow, or pristine white plexiglass) and placement to ensure their business becomes a true street landmark.

You must return a strictly valid JSON object with "slogans" (an array of 4 items, each with "text" and "rationale") and "recommendations" (an array of 2 strings). Do not include any comments or markdown syntax.`;

    // Query Gemini 3.5 Flash for the fast, creative text task
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            slogans: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  text: { type: "STRING" },
                  rationale: { type: "STRING" }
                },
                required: ["text", "rationale"]
              }
            },
            recommendations: {
              type: "ARRAY",
              items: { type: "STRING" }
            }
          },
          required: ["slogans", "recommendations"]
        },
        temperature: 0.85,
      },
    });

    const textOutput = response.text || "{}";
    const cleanedOutput = cleanJsonString(textOutput);

    // Parse to ensure valid JSON returned
    const parsedData = JSON.parse(cleanedOutput);

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Slogan Generator Error:", error);
    return NextResponse.json(
      {
        error: "Failed to generate brand copy advice.",
        details: error.message || error,
      },
      { status: 500 }
    );
  }
}
