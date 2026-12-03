/**
 * Standalone Portable Visual Component: VIS-PILOT-003 (Advertising Capture vs. Visit Destination)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-003",
  "title": "Advertising Capture vs. Visit Destination",
  "titleKey": "visit.title",
  "subtitle": "Decoupled capture area (Aziza zone) and real-world Visit destination (Spring Coffee) with verified dwell & offline sync",
  "ecosystem": "geospatial-advertising",
  "sector": "04. Advertising Lifecycle & Visit Ads",
  "chapterRef": "Chapter 04 & V15 Item 15",
  "v15Ref": "V15 Item 15 (Destination-Based Visits)",
  "sourceDocumentSection": "Chapter 04 & V15 Item 15 | V15 Item 15 (Destination-Based Visits)",
  "feature": "Destination-Based Visit Ads",
  "subFeature": "Capture-Destination Separation & Dwell Verification",
  "description": "Visualizes how ADINCI separates the zone where a user discovers a Visit Ad (e.g. Aziza capture zone) from the physical business destination (Spring Coffee). Shows Direction navigation, 1-minute dwell verification ring, and the distinction between local offline recording and server-verified completion.",
  "semanticKeywords": [
    "visit ad",
    "capture zone",
    "destination",
    "spring coffee",
    "dwell time",
    "offline sync",
    "foot traffic"
  ],
  "investorQuestions": [
    "How does ADINCI drive real foot traffic to a shop from another part of town?",
    "What stops a user from spoofing a visit or claiming reward offline?",
    "Does a verified visit prove a customer bought something?"
  ],
  "voiceGuidance": "Walk through Stage 0 (Capture in Zone A) to Stage 2 (Direction navigation to Spring Coffee) to Stage 3 (1-minute verified dwell). Toggle Offline Mode if asked about connectivity: explain that offline events record locally as Pending and only confirm after server verification. Clarify that a visit is not proof of purchase.",
  "presentationSequence": 3,
  "isPilot": true,
  "templateId": "pilot-visit-ad",
  "format": "Animated User Journey",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/04-advertising-lifecycle/VIS-PILOT-003/scene.svg",
  "componentPath": "assets/04-advertising-lifecycle/VIS-PILOT-003/component.js",
  "thumbnailPath": "assets/04-advertising-lifecycle/VIS-PILOT-003/thumbnail.svg",
  "animationPath": "assets/04-advertising-lifecycle/VIS-PILOT-003/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "visit-stage-capture",
      "labelKey": "visit.capture",
      "fallbackLabel": "Capture Ad in Zone A",
      "descriptionKey": "visit.capture",
      "fallbackDescription": "User discovers Spring Coffee Visit Ad while inside an eligible capture zone.",
      "focusElementIds": [
        "visit-capture-zone",
        "visit-ad-card"
      ],
      "durationMs": 3000
    },
    {
      "index": 1,
      "id": "visit-stage-direction",
      "labelKey": "visit.route",
      "fallbackLabel": "Direction & Route Navigation",
      "descriptionKey": "visit.route",
      "fallbackDescription": "User taps Direction; route opens to the separate destination zone (offline download optional).",
      "focusElementIds": [
        "visit-nav-path",
        "visit-capture-zone",
        "visit-dest-zone"
      ],
      "durationMs": 3200
    },
    {
      "index": 2,
      "id": "visit-stage-dwell",
      "labelKey": "visit.dwell",
      "fallbackLabel": "Arrival & Verified Dwell Period",
      "descriptionKey": "visit.dwell",
      "fallbackDescription": "User enters Spring Coffee perimeter and stays for the required dwell window (1 min example).",
      "focusElementIds": [
        "visit-dest-zone",
        "visit-dwell-ring"
      ],
      "durationMs": 3400
    },
    {
      "index": 3,
      "id": "visit-stage-verify",
      "labelKey": "visit.confirmed",
      "fallbackLabel": "Server Validation & Reward",
      "descriptionKey": "visit.confirmed",
      "fallbackDescription": "Server checks campaign validity, event sequence, GPS/dwell integrity, and deduplication.",
      "focusElementIds": [
        "visit-server-gate",
        "visit-reward-status"
      ],
      "durationMs": 3000
    }
  ],
  "controllableElements": [
    {
      "id": "visit-capture-zone",
      "label": "Capture Area (Zone A)",
      "category": "Zone"
    },
    {
      "id": "visit-dest-zone",
      "label": "Visit Destination (Spring Coffee)",
      "category": "Destination"
    },
    {
      "id": "visit-nav-path",
      "label": "Direction Navigation Path",
      "category": "Navigation"
    },
    {
      "id": "visit-dwell-ring",
      "label": "Dwell Verification Timer",
      "category": "Verification"
    },
    {
      "id": "visit-server-gate",
      "label": "Server Fraud & Sync Gate",
      "category": "Verification"
    },
    {
      "id": "visit-reward-status",
      "label": "Reward Eligibility Status",
      "category": "Outcome"
    }
  ],
  "controllableElementIds": [
    "visit-capture-zone",
    "visit-dest-zone",
    "visit-nav-path",
    "visit-dwell-ring",
    "visit-server-gate",
    "visit-reward-status"
  ],
  "parameters": [
    {
      "key": "dwellSeconds",
      "label": "Required Dwell Duration",
      "type": "number",
      "value": 60,
      "min": 30,
      "max": 300,
      "step": 30,
      "unit": "sec (example)",
      "hypothetical": true
    },
    {
      "key": "offlineMode",
      "label": "Simulate Offline Capture + Later Sync",
      "type": "boolean",
      "value": false
    }
  ],
  "supportedLanguages": [
    "en",
    "ar",
    "fr",
    "it",
    "zh",
    "ru",
    "de",
    "es",
    "pt",
    "ja",
    "ko",
    "tr",
    "hi",
    "id"
  ],
  "translationKeys": [
    "visit.title",
    "visit.capture",
    "visit.destination",
    "visit.route",
    "visit.dwell",
    "visit.offline",
    "visit.confirmed"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-002",
    "VIS-PILOT-005",
    "VIS-PILOT-006"
  ],
  "containsHypotheticalData": true
};

export function getDefaultParameters() {
  const map = {};
  for (const p of ASSET_METADATA.parameters || []) map[p.key] = p.value;
  return map;
}

export function render(state = {}, translationsByLocale = {}) {
  const mergedParams = { ...getDefaultParameters(), ...(state.params || {}) };
  return renderPortableSceneSvg(
    ASSET_METADATA,
    {
      stage: Number(state.stage) || 0,
      highlightedElementId: state.highlightedElementId ?? null,
      params: mergedParams,
      language: state.language || 'en',
    },
    translationsByLocale
  );
}
