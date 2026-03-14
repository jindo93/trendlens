import { anthropic } from "@ai-sdk/anthropic";

export const model = anthropic("claude-sonnet-4-20250514");

export const lightModel = anthropic("claude-haiku-4-5-20251001");

export const webSearchTool = anthropic.tools.webSearch_20250305({
  maxUses: 5,
  userLocation: { type: "approximate", country: "KR" },
});

export const lightWebSearchTool = anthropic.tools.webSearch_20250305({
  maxUses: 2,
  userLocation: { type: "approximate", country: "KR" },
});
