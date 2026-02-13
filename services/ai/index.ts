import { MockAIProvider } from "./MockAIProvider";
import { VertexAIProvider } from "./VertexAIProvider";
import type { AIProvider } from "./types";

let aiProviderInstance: AIProvider | null = null;

export function getAIProvider(): AIProvider {
  if (aiProviderInstance) {
    return aiProviderInstance;
  }

  if (process.env.USE_VERTEX_AI === "true") {
    try {
      aiProviderInstance = new VertexAIProvider();
      return aiProviderInstance;
    } catch (error) {
      console.warn("Vertex AI initialization failed, using MockAIProvider:", error);
    }
  }

  aiProviderInstance = new MockAIProvider();
  return aiProviderInstance;
}

export type { AIProvider, Citation, SuggestedAction } from "./types";
