# Prompt Injection Detector (Prototype)

A FastAPI prototype that scores text for prompt injection using three checks, plus a dashboard mock-up. It is a learning project, not a security product. **Its accuracy has not been measured.**

## What is implemented

- **Scanner** (`apps/api/app/engines/scanner.py`), combining:
  - 8 regular expressions for common attack phrases.
  - Embedding similarity (`all-MiniLM-L6-v2`) against 4 example attacks.
  - The public classifier [`protectai/deberta-v3-base-prompt-injection-v2`](https://huggingface.co/protectai/deberta-v3-base-prompt-injection-v2). It was trained by ProtectAI, not by this project.
- **Tool-call guard** (`agent_guard.py`): pattern checks on the arguments of sensitive tools. It is not connected to any endpoint.
- **Red-team loop** (`simulator.py`): an LLM writes an attack, the scanner checks it, and the LLM tries again up to three times. It needs an OpenAI API key.

## What is simulated or missing

- The dashboard shows fixed sample data and does not call the API.
- `/analytics/summary`, `/threats/live` and `/ws/threats` return sample or random events, not real detections.
- The firewall middleware only checks requests to `/v1/chat/completions`, and this API does not implement that route. If the scanner fails, the request is let through.
- Redis and Qdrant start with Docker Compose, but the code does not use them.
- There are no automated tests.

## Correction

Earlier versions of this README claimed 99.4% accuracy, under 50 ms latency, 10,000+ requests per second, 50,000+ attack signatures and production readiness. There was no benchmark behind those figures, so they have been removed.

## Run it

```bash
git clone https://github.com/Ananthapadmanabhan333/Prompt-Injection-Detector.git
cd Prompt-Injection-Detector
cp .env.example .env   # add an OpenAI API key for the red-team loop
docker compose up --build
```

API: `http://localhost:8000` (try `POST /scan` with `{"prompt": "..."}`). Dashboard mock-up: `http://localhost:3000`.

## Next step

Measure false positives and missed attacks on a public prompt-injection dataset, compared with the ProtectAI model used alone.

## License

MIT
