import { MockAIProvider } from "./MockAIProvider";
import type { AIProvider } from "./types";

/**
 * VertexAIProvider - optional Vertex AI integration.
 * When USE_VERTEX_AI=true and @google-cloud/aiplatform is configured,
 * load the SDK at runtime (e.g. via dynamic import in getAIProvider).
 * This class extends MockAIProvider so the build never depends on Google Cloud SDK.
 */
export class VertexAIProvider extends MockAIProvider implements AIProvider {
  constructor() {
    super();
    // Vertex AI SDK is loaded dynamically in getAIProvider when USE_VERTEX_AI=true
  }
}
