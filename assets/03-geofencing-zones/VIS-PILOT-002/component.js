/**
 * Standalone Portable Visual Component: VIS-PILOT-002 (Animated Geofencing Technology)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-002",
  "title": "Animated Geofencing Technology",
  "titleKey": "geo.title",
  "subtitle": "Virtual boundaries (Micro-Zone, Macro-Zone, Charity Hexagon, Civic Pin), user entry, discovery & verified completion",
  "ecosystem": "geospatial-advertising",
  "sector": "03. Geofencing & Digital Zones",
  "chapterRef": "Chapter 03 & Chapter 11",
  "v15Ref": "Oct Presentation; V15 Items 13, 15, 19, 25, 26",
  "sourceDocumentSection": "Chapter 03 & Chapter 11 | Oct Presentation; V15 Items 13, 15, 19, 25, 26",
  "feature": "Geofencing & Zone Taxonomy",
  "subFeature": "Entry Detection vs. Qualifying Action Completion",
  "description": "Simulates a modern city grid with distinct ADINCI geometries: square Micro-Zone, circular Macro-Zone, hexagonal Charity Zone, and independent Civic Pin. Animates a consented mobile user crossing a boundary, discovering an eligible ad, completing the required action, and unlocking verified reward eligibility.",
  "semanticKeywords": [
    "geofencing",
    "micro-zone",
    "macro-zone",
    "boundary",
    "gps",
    "discovery",
    "reward",
    "hexagonal"
  ],
  "investorQuestions": [
    "How does ADINCI geofencing actually work on the street?",
    "What is the difference between a Micro-Zone, a Macro-Zone, and a Charity Zone?",
    "Does a user get paid simply for walking past a zone?"
  ],
  "voiceGuidance": "Highlight the distinct shapes first: Micro-Zones are square/rectangular commercial placements, Macro-Zones cover broader circular areas, Charity Zones are hexagonal, and Civic Pins are independent of commercial rights. Emphasize at Stage 3 that entering a boundary only makes the ad discoverable — reward requires verified completion.",
  "presentationSequence": 2,
  "isPilot": true,
  "templateId": "pilot-geofencing",
  "format": "Animated Geofence Simulation",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/03-geofencing-zones/VIS-PILOT-002/scene.svg",
  "componentPath": "assets/03-geofencing-zones/VIS-PILOT-002/component.js",
  "thumbnailPath": "assets/03-geofencing-zones/VIS-PILOT-002/thumbnail.svg",
  "animationPath": "assets/03-geofencing-zones/VIS-PILOT-002/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "geo-stage-city",
      "labelKey": "geo.title",
      "fallbackLabel": "City Grid & Four Zone Geometries",
      "descriptionKey": "geo.title",
      "fallbackDescription": "Micro-Zone square, Macro-Zone circle, Charity Hexagon, and independent Civic Pin.",
      "focusElementIds": [
        "geo-micro-zone",
        "geo-macro-zone",
        "geo-charity-hex",
        "geo-civic-pin"
      ],
      "durationMs": 3000
    },
    {
      "index": 1,
      "id": "geo-stage-approach",
      "labelKey": "geo.user",
      "fallbackLabel": "User Approaches Boundary",
      "descriptionKey": "geo.user",
      "fallbackDescription": "Consented mobile device approaches the virtual Micro-Zone perimeter.",
      "focusElementIds": [
        "geo-user-marker",
        "geo-trajectory"
      ],
      "durationMs": 2800
    },
    {
      "index": 2,
      "id": "geo-stage-entry",
      "labelKey": "geo.ad_card",
      "fallbackLabel": "Boundary Crossing & Ad Discovery",
      "descriptionKey": "geo.ad_card",
      "fallbackDescription": "Qualifying entry triggers eligible campaign discovery on the user device.",
      "focusElementIds": [
        "geo-micro-zone",
        "geo-ad-popup",
        "geo-user-marker"
      ],
      "durationMs": 3200
    },
    {
      "index": 3,
      "id": "geo-stage-action",
      "labelKey": "geo.notice",
      "fallbackLabel": "Qualifying Action Completed",
      "descriptionKey": "geo.notice",
      "fallbackDescription": "User completes the required ad engagement; server validates deduplication and eligibility.",
      "focusElementIds": [
        "geo-ad-popup",
        "geo-verification-check"
      ],
      "durationMs": 3000
    },
    {
      "index": 4,
      "id": "geo-stage-reward",
      "labelKey": "geo.reward",
      "fallbackLabel": "Verified Reward Issued",
      "descriptionKey": "geo.reward",
      "fallbackDescription": "Eligible ADINCI Coins credited to user balance after verified completion.",
      "focusElementIds": [
        "geo-reward-badge",
        "geo-user-marker"
      ],
      "durationMs": 3000
    }
  ],
  "controllableElements": [
    {
      "id": "geo-micro-zone",
      "label": "Micro-Zone (Commercial Square)",
      "category": "Zone"
    },
    {
      "id": "geo-macro-zone",
      "label": "Macro-Zone (Circular Coverage)",
      "category": "Zone"
    },
    {
      "id": "geo-charity-hex",
      "label": "Charity Zone (Hexagon)",
      "category": "Zone"
    },
    {
      "id": "geo-civic-pin",
      "label": "Civic Safety Pin (Non-Commercial)",
      "category": "Civic"
    },
    {
      "id": "geo-user-marker",
      "label": "Moving User Marker",
      "category": "Actor"
    },
    {
      "id": "geo-ad-popup",
      "label": "Discovered Ad Notification",
      "category": "UI"
    },
    {
      "id": "geo-reward-badge",
      "label": "Verified Reward Issuance",
      "category": "Outcome"
    }
  ],
  "controllableElementIds": [
    "geo-micro-zone",
    "geo-macro-zone",
    "geo-charity-hex",
    "geo-civic-pin",
    "geo-user-marker",
    "geo-ad-popup",
    "geo-reward-badge"
  ],
  "parameters": [
    {
      "key": "mapStyle",
      "label": "Map View Style",
      "type": "select",
      "value": "standard3d",
      "options": [
        {
          "value": "standard3d",
          "label": "Mapbox Standard 3D (Concept)"
        },
        {
          "value": "satellite",
          "label": "Flat Satellite View"
        }
      ]
    },
    {
      "key": "zoneRadiusLabel",
      "label": "Illustrative Macro Radius (m)",
      "type": "number",
      "value": 350,
      "min": 100,
      "max": 1000,
      "step": 50,
      "unit": "m (hypothetical)",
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
    "geo.title",
    "geo.micro",
    "geo.macro",
    "geo.charity",
    "geo.civic",
    "geo.user",
    "geo.ad_card",
    "geo.reward",
    "geo.notice"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-001",
    "VIS-PILOT-003",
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
