---
name: add-ai-feature
description: Add an AI-powered feature to this reminder application. Use when implementing model-backed parsing, summarization, semantic search, evaluation, or retrieval.
---

# Add AI feature

## Workflow

1. Identify the existing React screen or domain action that owns the feature.
2. Keep secrets and model credentials in backend-only configuration.
3. Add a backend-facing wrapper under `src/services/` if the API call belongs in this repository.
4. Validate model output before it crosses into application types or domain mutations.
5. Preserve loading, error, timeout, and retry states in the React UI.
6. Add representative success and failure examples for evaluation.

## Defaults

- Prefer structured JSON for deterministic application behavior.
- Do not silently accept malformed model output.
- Normalize values through existing application types.
- Never put provider API keys in `VITE_*` variables or source code.
- Begin with a focused end-to-end feature before adding embeddings or agents.
