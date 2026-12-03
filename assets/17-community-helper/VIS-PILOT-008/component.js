/**
 * Standalone Portable Visual Component: VIS-PILOT-008 (Community Helper & Smart Proximity Assistance)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-008",
  "title": "Community Helper & Smart Proximity Assistance",
  "titleKey": "help.title",
  "subtitle": "Decentralized direct aid, multi-goal rescue tracker, route-adjacent detour matching & privacy protection",
  "ecosystem": "community-civic-governance",
  "sector": "17. Community Helper & Humanitarian",
  "chapterRef": "Chapter 11, Chapter 17 & Chapter 27",
  "v15Ref": "V15 Items 23–25, 33.2",
  "sourceDocumentSection": "Chapter 11, Chapter 17 & Chapter 27 | V15 Items 23–25, 33.2",
  "feature": "Smart Proximity Assistance & Goal-Based Aid",
  "subFeature": "Route Detour Matching & Non-Custodial Multi-Goal Cases",
  "description": "Live geospatial simulation of Community Helper: a decentralized free assistance network requiring no mandatory charity intermediary. Demonstrates both roadside fuel assistance along a driver’s active route (configurable 5/10/20 min detour) and a multi-goal injured animal rescue (Transport + Clinic + Direct Off-Platform TND 2,000 support) with strict privacy masking.",
  "semanticKeywords": [
    "community helper",
    "assistance",
    "animal rescue",
    "route detour",
    "humanitarian",
    "multi-goal",
    "privacy"
  ],
  "investorQuestions": [
    "Does Community Helper require an NGO to approve every request?",
    "How does ADINCI match helpers who are already driving nearby?",
    "How do you protect vulnerable families’ home addresses and avoid holding donation funds?"
  ],
  "voiceGuidance": "Demonstrate the multi-goal case breakdown: three volunteers independently cover Transport, Clinic acceptance, and Direct off-platform clinic payment (separating Declared vs. Confirmed without ADINCI custody). Adjust the Route Detour slider to show Help Along Your Route matching, and emphasize emergency service precedence.",
  "presentationSequence": 8,
  "isPilot": true,
  "templateId": "pilot-community-helper",
  "format": "Geospatial Operations Map",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/17-community-helper/VIS-PILOT-008/scene.svg",
  "componentPath": "assets/17-community-helper/VIS-PILOT-008/component.js",
  "thumbnailPath": "assets/17-community-helper/VIS-PILOT-008/thumbnail.svg",
  "animationPath": "assets/17-community-helper/VIS-PILOT-008/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "help-stage-post",
      "labelKey": "help.case",
      "fallbackLabel": "Case Posted with Privacy Mask",
      "descriptionKey": "help.case",
      "fallbackDescription": "Direct free assistance posted with approximate public radius; sensitive exact locations stay protected.",
      "focusElementIds": [
        "help-case-pin",
        "help-privacy-shield"
      ],
      "durationMs": 3000
    },
    {
      "index": 1,
      "id": "help-stage-route",
      "labelKey": "help.route_match",
      "fallbackLabel": "Smart Proximity & Route Detour Matching",
      "descriptionKey": "help.route_match",
      "fallbackDescription": "Matches skills, availability, and consented route detour window (e.g. +5 / +10 / +20 min).",
      "focusElementIds": [
        "help-route-corridor",
        "help-volunteer-car"
      ],
      "durationMs": 3200
    },
    {
      "index": 2,
      "id": "help-stage-goals",
      "labelKey": "help.goal_transport",
      "fallbackLabel": "Independent Multi-Goal Fulfillment",
      "descriptionKey": "help.goal_transport",
      "fallbackDescription": "Separate participants cover Transport, Vet Clinic, and Direct Off-Platform Support without ADINCI custody.",
      "focusElementIds": [
        "help-goals-panel",
        "help-clinic-node"
      ],
      "durationMs": 3400
    },
    {
      "index": 3,
      "id": "help-stage-close",
      "labelKey": "help.goal_direct",
      "fallbackLabel": "Verified Closure & Map Sync",
      "descriptionKey": "help.goal_direct",
      "fallbackDescription": "Commitments are distinct from completion; confirmed closure updates both the Living Map and specialist page.",
      "focusElementIds": [
        "help-goals-panel",
        "help-case-pin"
      ],
      "durationMs": 3000
    }
  ],
  "controllableElements": [
    {
      "id": "help-case-pin",
      "label": "Active Community Case Pin",
      "category": "Map"
    },
    {
      "id": "help-privacy-shield",
      "label": "Approximate Location Privacy Shield",
      "category": "Safety"
    },
    {
      "id": "help-route-corridor",
      "label": "Help Along Your Route Corridor",
      "category": "Navigation"
    },
    {
      "id": "help-volunteer-car",
      "label": "Matched Volunteer En Route",
      "category": "Actor"
    },
    {
      "id": "help-clinic-node",
      "label": "Community Sponsored Clinic",
      "category": "Partner"
    },
    {
      "id": "help-goals-panel",
      "label": "Multi-Goal Progress Tracker",
      "category": "Workflow"
    }
  ],
  "controllableElementIds": [
    "help-case-pin",
    "help-privacy-shield",
    "help-route-corridor",
    "help-volunteer-car",
    "help-clinic-node",
    "help-goals-panel"
  ],
  "parameters": [
    {
      "key": "detourMinutes",
      "label": "Accepted Route Detour",
      "type": "select",
      "value": "10",
      "options": [
        {
          "value": "5",
          "label": "+5 min on route"
        },
        {
          "value": "10",
          "label": "+10 min detour"
        },
        {
          "value": "20",
          "label": "+20 min wide match"
        }
      ]
    },
    {
      "key": "confirmedAidTnd",
      "label": "Direct Off-Platform Confirmed Aid",
      "type": "number",
      "value": 1450,
      "min": 0,
      "max": 2000,
      "step": 50,
      "unit": "TND / 2,000",
      "hypothetical": true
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
    "help.title",
    "help.case",
    "help.goal_transport",
    "help.goal_vet",
    "help.goal_direct",
    "help.route_match",
    "help.privacy"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-001",
    "VIS-PILOT-009",
    "VIS-PILOT-010"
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
