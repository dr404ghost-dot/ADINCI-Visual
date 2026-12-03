# ADINCI Ambassador — Portable Visual Library Integration Guide

**Package:** `ADINCI_VISUAL_LIBRARY`  
**Library Schema Version:** `2.0.0`  
**Approved Public Flagship Pilots Exported:** `9`  
**Withheld / Excluded Assets (Founder Review, R&D, Confidential, Planned):** `295`  
**Zero-AI Runtime Playback:** Guaranteed (`0` additional LLM or image-generation calls required to retrieve, render, animate, highlight, update parameters, or switch across all 14 languages)

---

## 1. Architecture Overview

ADINCI Visual Studio exports a **100% portable, zero-dependency ES Module & Web Component visual library** designed to act as the real-time visual intelligence layer of **ADINCI Ambassador**.

During a live natural voice conversation powered by **Gemini 4 Live** (and the `@google/genai` Live API models `gemini-3.8-live` / `gemini-3.8-live-extended-thinking`):

1. The investor or user speaks naturally in any of the **14 supported languages** (including Arabic RTL).
2. Gemini Live selects one of the **10 standardized function declarations** registered from `manifest.json`.
3. The ADINCI Ambassador backend bridges the tool call to the browser (or evaluates `search_visual` locally on the server) via `AdinciVisualController.invokeTool(call.name, call.args)`.
4. The portable controller validates every parameter against `controller/command-schemas.json`, mutates stage state deterministically, validates the structured response envelope, and returns the result immediately via `session.sendToolResponse(...)`.
5. `<adinci-visual-stage>` renders the matching standalone pilot component (`assets/<sector>/<id>/component.js`) with live SVG animations, spotlight dimming, dynamic parameter recalculation, and instant RTL localization — **with zero runtime AI API calls**.

```text
[Investor Voice (16kHz PCM)]
        │
        ▼
[Ambassador Server] ──► ai.live.connect (Gemini 4 Live / gemini-3.8-live-extended-thinking)
        │                      │
        │◄── toolCall ─────────┘  (search_visual, show_visual, highlight_element,
        │                          animate_step, play_animation, pause_animation,
        │                          update_values, change_language, reset_visual, clear_visual)
        ▼
[AdinciVisualController.invokeTool(name, args)]   ◄── 0 AI API calls, schema-validated
        │
        ├──► session.sendToolResponse({ id, name, response })
        └──► WebSocket push ──► Browser <adinci-visual-stage> (Standalone ES Module + SVG)
```

---

## 2. Exported Package Structure

Every file inside `ADINCI_VISUAL_LIBRARY.zip` (and `exports/adinci-visual-library/`) works independently outside ADINCI Visual Studio:

```text
ADINCI_VISUAL_LIBRARY/
├── package.json                               # Zero-dependency ES module manifest
├── index.js / index.d.ts                      # Unified entry point (controller + stage + loader)
├── manifest.json                              # Full v2.0.0 manifest (9 approved pilots + 10 tool schemas)
├── VERSION.json                               # Build version & export audit metadata
├── AMBASSADOR_INTEGRATION.md                  # This integration specification
├── standalone-demo.html                       # Self-contained zero-build browser test harness
├── controller/
│   ├── adinci-visual-controller.js            # Zero-dependency 10-command validated runtime controller
│   ├── adinci-visual-controller.d.ts          # TypeScript definitions
│   └── command-schemas.json                   # Formal JSON parameter & response schemas
├── components/
│   ├── adinci-visual-stage.js                 # Portable <adinci-visual-stage> Web Component + mount helper
│   ├── scene-renderers.js                     # Bespoke interactive SVG renderers for all approved pilots
│   └── styles.css                             # Keyframe animations, spotlight highlights & RTL styles
├── translations/
│   ├── index.json                             # Locale registry (14 languages with LTR/RTL metadata)
│   └── <locale>.json                          # en, ar (RTL), fr, it, zh, ru, de, es, pt, ja, ko, tr, hi, id
└── assets/
    └── <sector-slug>/<asset-id>/
        ├── scene.svg                          # Sanitized static SVG snapshot with all controllable IDs
        ├── thumbnail.svg                      # Sanitized preview card thumbnail
        ├── animation.json                     # Stage timeline, focus element IDs & interactive parameters
        ├── metadata.json                      # Sanitized public metadata (internal notes stripped)
        └── component.js                       # Standalone per-asset ES module visual component
```

---

## 3. Governance & Public Export Boundary

ADINCI Visual Studio enforces strict publication gates during export:

- **Exported (9 Approved Public Flagship Pilots):** `VIS-PILOT-001`, `VIS-PILOT-002`, `VIS-PILOT-003`, `VIS-PILOT-005`, `VIS-PILOT-006`, `VIS-PILOT-007`, `VIS-PILOT-008`, `VIS-PILOT-009`, `VIS-PILOT-010`.
- **Explicitly Withheld — NEVER Auto-Approved:**
  - **`VIS-PILOT-004` (Interactive Advertising Financial Flows):** Classified `Founder Review Required` (`pending_review`) because ordinary commercial split candidates (`80/20`, `60/30/10`) and the invalid `60/30/20 = 110%` historical conflict require explicit founder approval before public disclosure.
  - **`ADINCI Guardian` (`VIS-CH25-001` through `VIS-CH25-QA`):** Hard-blocked as `R&D Concept` (feasibility-stage only; must never be presented as an existing live product).
  - **Confidential / Internal Notes:** `founderNote` and `aiEnhancementNotes` fields are stripped from exported `manifest.json` and `metadata.json`.
  - **294 Planned Catalog Assets:** Held in `planned` state pending explicit founder approval before batch production.

If Gemini Live attempts `show_visual({ assetId: "VIS-PILOT-004" })` or `show_visual({ assetId: "VIS-CH25-001" })`, the controller deterministically returns `{ ok: false, code: "ASSET_RESTRICTED", ... }` without exposing restricted content.

---

## 4. Standardized 10-Command Interface & Validated Schemas

Every command returns a strictly validated response envelope conforming to:

```json
{
  "ok": true,
  "command": "show_visual",
  "code": "OK",
  "message": "Displayed VIS-PILOT-002 (Animated Geofencing Technology).",
  "timestamp": "2026-12-03T13:30:00.000Z",
  "data": {},
  "state": {
    "activeAssetId": "VIS-PILOT-002",
    "highlightedElementId": null,
    "currentStage": 0,
    "totalStages": 5,
    "isPlaying": false,
    "language": "en",
    "dir": "ltr",
    "parameterValues": {
      "mapStyle": "standard3d",
      "zoneRadiusLabel": 350
    }
  }
}
```

Possible error codes: `VALIDATION_ERROR`, `ASSET_RESTRICTED`, `ASSET_NOT_FOUND`, `NO_ACTIVE_VISUAL`, `ELEMENT_NOT_FOUND`, `INVALID_STAGE`, `INVALID_PARAMETERS`, `UNSUPPORTED_LOCALE`.

### 1. `search_visual`

Ranks approved public ADINCI visuals matching a spoken investor question, feature name, keyword, or sector without calling an LLM.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - `query` (`STRING`, required): Natural language question, feature term, or asset ID (e.g. "geofencing", "Spring Coffee visit ad", "charity zone 100%").
  - `sector` (`STRING`, optional): Optional sector filter substring (e.g. "Charity Zones", "Commerce").
  - `ecosystem` (`STRING`, optional, enum: `geospatial-advertising | financial-loyalty | navigation-commerce-services | community-civic-governance`): Optional ecosystem filter.
  - `limit` (`INTEGER`, optional, min: `1`, max: `10`): Maximum number of ranked matches to return (1-10, default 5).
- **Example Invocation:**
```json
{
  "name": "search_visual",
  "args": {
    "query": "How does destination Visit Ad work with offline sync?",
    "limit": 3
  }
}
```
- **Validated Response `data` Payload:** Contains query, totalMatches, and matches[] with assetId, title, sector, score, matchedTerms, voiceGuidance, stageCount, controllableElementIds, parameterKeys.

### 2. `show_visual`

Displays an approved public visual on the Ambassador stage immediately from the local library with optional starting stage and language.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - `assetId` (`STRING`, required): Approved visual asset ID from manifest.json (e.g. "VIS-PILOT-002").
  - `stageIndex` (`INTEGER`, optional, min: `0`, max: `20`): Optional initial 0-based animation stage index.
  - `language` (`STRING`, optional, enum: `en | ar | fr | it | zh | ru | de | es | pt | ja | ko | tr | hi | id`): Optional ISO locale code to apply immediately.
- **Example Invocation:**
```json
{
  "name": "show_visual",
  "args": {
    "assetId": "VIS-PILOT-002",
    "stageIndex": 0,
    "language": "en"
  }
}
```
- **Validated Response `data` Payload:** Contains assetId, title, sourceDocumentSection, voiceGuidance, stages, controllableElementIds, parameters, containsHypotheticalData.

### 3. `highlight_element`

Spotlights a specific controllable SVG element ID on the currently displayed visual, or clears the spotlight when elementId is null.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - `elementId` (`STRING`, required, nullable): Exact controllable SVG element ID from the active asset (e.g. "geo-micro-zone"), or null / empty string to clear highlight.
- **Example Invocation:**
```json
{
  "name": "highlight_element",
  "args": {
    "elementId": "geo-micro-zone"
  }
}
```
- **Validated Response `data` Payload:** Contains activeAssetId, highlightedElementId, and elementLabel (or null when cleared).

### 4. `animate_step`

Jumps directly to a numbered animation stage (0-indexed) on the active visual and focuses that stage’s primary SVG elements.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - `stageIndex` (`INTEGER`, required, min: `0`, max: `20`): Zero-based stage index within the active asset stages array.
- **Example Invocation:**
```json
{
  "name": "animate_step",
  "args": {
    "stageIndex": 2
  }
}
```
- **Validated Response `data` Payload:** Contains stageIndex, totalStages, stageId, label, description, focusElementIds, and durationMs.

### 5. `play_animation`

Starts deterministic stage-by-stage animation playback on the active visual using its embedded stage durations.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - `loop` (`BOOLEAN`, optional): If true, loops back to stage 0 after the final stage. Defaults to false.
  - `speedMultiplier` (`NUMBER`, optional, min: `0.25`, max: `4`): Playback speed factor between 0.25 and 4.0 (default 1.0).
- **Example Invocation:**
```json
{
  "name": "play_animation",
  "args": {
    "loop": false,
    "speedMultiplier": 1
  }
}
```
- **Validated Response `data` Payload:** Contains isPlaying, currentStage, totalStages, loop, and speedMultiplier.

### 6. `pause_animation`

Pauses active stage playback cleanly while keeping the current visual, stage, spotlight, and parameter values intact.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - *(none)*
- **Example Invocation:**
```json
{
  "name": "pause_animation",
  "args": {}
}
```
- **Validated Response `data` Payload:** Contains isPlaying (false) and currentStage.

### 7. `update_values`

Updates one or more interactive parameters on the active visual (strictly validated against each parameter’s schema, range, and options).

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - `values` (`OBJECT`, required): Object mapping parameter keys to numbers, booleans, or allowed select option strings (e.g. {"dwellSeconds": 120, "offlineMode": true}).
- **Example Invocation:**
```json
{
  "name": "update_values",
  "args": {
    "values": {
      "dwellSeconds": 120,
      "offlineMode": true
    }
  }
}
```
- **Validated Response `data` Payload:** Contains appliedValues, rejectedKeys (with reasons), and full active parameterValues.

### 8. `change_language`

Switches the visual stage and translation dictionary across all 14 supported languages with automatic RTL handling for Arabic.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - `language` (`STRING`, required, enum: `en | ar | fr | it | zh | ru | de | es | pt | ja | ko | tr | hi | id`): One of the 14 supported ADINCI locales (e.g. "ar" for Arabic RTL, "fr" for French, "en" for English).
- **Example Invocation:**
```json
{
  "name": "change_language",
  "args": {
    "language": "ar"
  }
}
```
- **Validated Response `data` Payload:** Contains language, dir ("ltr" or "rtl"), nativeName, and localized activeTitle.

### 9. `reset_visual`

Restores the active visual to Stage 0, clears any element spotlight, stops playback, and resets interactive parameters to schema defaults.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - *(none)*
- **Example Invocation:**
```json
{
  "name": "reset_visual",
  "args": {}
}
```
- **Validated Response `data` Payload:** Contains activeAssetId, resetStage (0), and restored parameterValues.

### 10. `clear_visual`

Clears the active visual from the Ambassador stage, stops playback timers, and returns the stage to an idle presentation canvas.

- **AI API Calls Required:** `0` (executes locally in < 5ms)
- **Parameters:**
  - *(none)*
- **Example Invocation:**
```json
{
  "name": "clear_visual",
  "args": {}
}
```
- **Validated Response `data` Payload:** Contains previousAssetId and cleared (true).

---

## 5. Gemini 4 Live / `@google/genai` Live API Integration

> **Security Rule:** All `@google/genai` calls run **server-side** using `process.env.GEMINI_API_KEY`. Never expose `GEMINI_API_KEY` to the browser.

### Step A — Server-Side Live Session with Non-Blocking Function Calling

Load `manifest.json` once on server startup, convert `manifest.geminiLiveTools` into `FunctionDeclaration[]`, and dispatch every incoming `toolCall` through `AdinciVisualController.invokeTool()`:

```ts
import fs from 'node:fs/promises';
import {
  Behavior,
  FunctionDeclaration,
  FunctionResponseScheduling,
  GoogleGenAI,
  InteractionStatus,
  LiveServerMessage,
  Modality,
  ThinkingLevel,
  Type,
} from '@google/genai';
import { WebSocketServer } from 'ws';
import { AdinciVisualController } from './adinci-visual-library/controller/adinci-visual-controller.js';

const manifest = JSON.parse(
  await fs.readFile('./adinci-visual-library/manifest.json', 'utf8')
);
const localeIndex = JSON.parse(
  await fs.readFile('./adinci-visual-library/translations/index.json', 'utf8')
);
const translations: Record<string, Record<string, string>> = {};
for (const entry of localeIndex.locales) {
  const dictFile = JSON.parse(
    await fs.readFile(`./adinci-visual-library/translations/${entry.code}.json`, 'utf8')
  );
  translations[entry.code] = dictFile.dictionary;
}

// Convert manifest tool declarations to typed @google/genai FunctionDeclaration[]
const ambassadorTools: FunctionDeclaration[] = manifest.geminiLiveTools.map(
  (tool: Record<string, unknown>) => ({
    ...tool,
    behavior: Behavior.NON_BLOCKING, // Required for extended thinking in Live API
  })
);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const wss = new WebSocketServer({ port: 8081 });

wss.on('connection', async (clientWs) => {
  // Dedicated zero-AI visual controller per live investor session
  const controller = new AdinciVisualController(manifest, translations);

  // Forward every deterministic visual state change to the browser stage immediately
  const unsubscribe = controller.subscribe((visualState, lastResult) => {
    if (clientWs.readyState === clientWs.OPEN) {
      clientWs.send(JSON.stringify({ type: 'visual_state', state: visualState, lastResult }));
    }
  });

  // Use 'gemini-3.8-live-extended-thinking' (or Gemini 4 Live endpoint when released)
  const session = await ai.live.connect({
    model: 'gemini-3.8-live-extended-thinking',
    config: {
      responseModalities: [Modality.AUDIO],
      thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
      },
      tools: [{ functionDeclarations: ambassadorTools }],
      systemInstruction: [
        'You are ADINCI Ambassador presenting the ADINCI geospatial ecosystem.',
        'Always call search_visual before answering a feature question, then call show_visual.',
        'Use animate_step, highlight_element, update_values, play_animation, pause_animation, and change_language to guide the live visual canvas as you speak.',
        'Never invent financial percentages or present R&D concepts (such as ADINCI Guardian) as live products.',
      ].join(' '),
    },
    callbacks: {
      onmessage: (message: LiveServerMessage) => {
        // 1. Stream 24kHz PCM voice audio to browser
        for (const part of message.serverContent?.modelTurn?.parts ?? []) {
          if (part.inlineData?.data && clientWs.readyState === clientWs.OPEN) {
            clientWs.send(JSON.stringify({ type: 'audio', audio: part.inlineData.data }));
          }
        }

        // 2. Execute standardized visual commands locally (0 extra AI API calls)
        for (const call of message.toolCall?.functionCalls ?? []) {
          const result = controller.invokeTool(
            call.name ?? '',
            (call.args as Record<string, unknown>) ?? {}
          );

          session.sendToolResponse({
            functionResponses: [
              {
                id: call.id,
                name: call.name,
                response: result,
                scheduling: FunctionResponseScheduling.WHEN_IDLE,
              },
            ],
          });
        }

        // 3. Track Live API interaction lifecycle
        const status = message.serverContent?.interactionStatus;
        if (status === InteractionStatus.IDLE && clientWs.readyState === clientWs.OPEN) {
          clientWs.send(JSON.stringify({ type: 'turn_idle' }));
        }
      },
    },
  });

  clientWs.on('message', (raw) => {
    const msg = JSON.parse(raw.toString());
    if (msg.type === 'audio') {
      session.sendRealtimeInput({
        audio: { data: msg.audio, mimeType: 'audio/pcm;rate=16000' },
      });
    }
  });

  clientWs.on('close', () => {
    controller.destroy();
    unsubscribe();
    session.close();
  });
});
```

### Step B — Browser Mounting (Zero React, Zero Build Required)

```html
<link rel="stylesheet" href="/adinci-visual-library/components/styles.css" />
<div id="ambassador-stage"></div>

<script type="module">
  import { createAmbassadorLibrary, mountAdinciVisualStage } from '/adinci-visual-library/index.js';

  const { controller } = await createAmbassadorLibrary('/adinci-visual-library');
  mountAdinciVisualStage(document.getElementById('ambassador-stage'), controller);

  // Sync directly from your Ambassador WebSocket tool events (0 AI calls):
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === 'visual_state' && msg.lastResult?.command) {
      controller.applyRemoteState(msg.state);
    }
  });
</script>
```

---

## 6. Natural Voice Conversation Flow Example

| Spoken Investor Prompt | Tool Call Emitted by Gemini Live | Instant Local Result (0 AI Calls) |
| --- | --- | --- |
| *"How does ADINCI drive real foot traffic to a café from another street?"* | `search_visual({ query: "foot traffic visit destination" })` | Returns `VIS-PILOT-003` (`Advertising Capture vs. Visit Destination`) with `voiceGuidance` |
| *(Ambassador starts explaining)* | `show_visual({ assetId: "VIS-PILOT-003", stageIndex: 0 })` | Renders Aziza Capture Zone → Spring Coffee Visit Destination SVG |
| *"What happens if the user loses mobile signal on the way?"* | `update_values({ values: { offlineMode: true, dwellSeconds: 90 } })` | Switches server gate banner to `OFFLINE RECORDING MODE (PENDING SYNC)` & updates ring to `90s` |
| *"Show the dwell verification ring."* | `highlight_element({ elementId: "visit-dwell-ring" })` | Spotlights `#visit-dwell-ring` and dims non-target elements |
| *"Play through the whole journey."* | `play_animation({ loop: false, speedMultiplier: 1.25 })` | Advances stages `0 → 1 → 2 → 3` automatically |
| *"Can you explain this in Arabic?"* | `change_language({ language: "ar" })` | Flips stage container to `dir="rtl"` and renders Arabic labels instantly |
| *"Reset and move on."* | `reset_visual()` → `clear_visual()` | Resets defaults, then clears stage cleanly |

---

## 7. Independent Standalone Verification

Before deploying to ADINCI Ambassador, validate the exported library completely outside ADINCI Visual Studio:

1. **Automated Node verification suite** (imports strictly from `exports/adinci-visual-library/`):
   ```bash
   npx tsx --test scripts/verify-exported-library.test.ts
   ```
2. **Zero-build standalone browser harness:**
   Open `standalone-demo.html` via any static HTTP server (or `/ambassador-standalone/standalone-demo.html` while ADINCI Visual Studio is running) and exercise all 10 commands while verifying **0 AI API calls** and **0 console errors**.
