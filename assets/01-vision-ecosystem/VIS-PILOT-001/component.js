/**
 * Standalone Portable Visual Component: VIS-PILOT-001 (The Complete ADINCI Ecosystem)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-001",
  "title": "The Complete ADINCI Ecosystem",
  "titleKey": "eco.title",
  "subtitle": "One connected geospatial interface linking Advertising, Commerce & Services, and Community & Civic systems",
  "ecosystem": "geospatial-advertising",
  "sector": "01. Vision & Unified Ecosystem",
  "chapterRef": "Chapter 01 & Chapter 27",
  "v15Ref": "Oct 2026 Presentation; V15 Items 22–35",
  "sourceDocumentSection": "Chapter 01 & Chapter 27 | Oct 2026 Presentation; V15 Items 22–35",
  "feature": "One Connected Geospatial Ecosystem",
  "subFeature": "World-to-Map Three-Pillar Architecture",
  "description": "Explains how ADINCI (Ad In Circle) transforms physical locations into an interactive digital layer connecting three synergistic economic and social pillars over one synchronized map, identity, messaging, navigation, and governance core.",
  "semanticKeywords": [
    "ecosystem",
    "overview",
    "vision",
    "unified map",
    "three pillars",
    "ad in circle",
    "architecture"
  ],
  "investorQuestions": [
    "What is ADINCI in one visual?",
    "How do advertising, commerce, services, and community connect instead of being separate apps?",
    "Which parts are demonstrated vs. approved product vision?"
  ],
  "voiceGuidance": "Start at Stage 0 on the global canvas. Trigger Stage 1 for Geospatial Advertising, Stage 2 for Commerce & Services, Stage 3 for Community & Civic Intelligence, and Stage 4 to spotlight the shared Living Map core. Remind investors that network growth and accessibility conformance are design objectives, not unmeasured claims.",
  "presentationSequence": 1,
  "isPilot": true,
  "templateId": "pilot-ecosystem",
  "format": "Interactive Ecosystem Map",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/01-vision-ecosystem/VIS-PILOT-001/scene.svg",
  "componentPath": "assets/01-vision-ecosystem/VIS-PILOT-001/component.js",
  "thumbnailPath": "assets/01-vision-ecosystem/VIS-PILOT-001/thumbnail.svg",
  "animationPath": "assets/01-vision-ecosystem/VIS-PILOT-001/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "stage-global",
      "labelKey": "eco.stage.0",
      "fallbackLabel": "Global Geospatial Canvas",
      "descriptionKey": "eco.stage.0",
      "fallbackDescription": "Physical cities transformed into an interactive digital geospatial canvas.",
      "focusElementIds": [
        "eco-core-map"
      ],
      "durationMs": 3200
    },
    {
      "index": 1,
      "id": "stage-ads",
      "labelKey": "eco.stage.1",
      "fallbackLabel": "Advertising & Digital Zones",
      "descriptionKey": "eco.stage.1",
      "fallbackDescription": "Advertisers, digital zone operators, and users connect through location-relevant engagement.",
      "focusElementIds": [
        "eco-pillar-ads",
        "eco-link-ads"
      ],
      "durationMs": 3200
    },
    {
      "index": 2,
      "id": "stage-commerce",
      "labelKey": "eco.stage.2",
      "fallbackLabel": "Commerce, Stores & Services",
      "descriptionKey": "eco.stage.2",
      "fallbackDescription": "Zone Stores, Enterprise catalogs, local professionals, and live personal shopping.",
      "focusElementIds": [
        "eco-pillar-commerce",
        "eco-link-commerce"
      ],
      "durationMs": 3200
    },
    {
      "index": 3,
      "id": "stage-community",
      "labelKey": "eco.stage.3",
      "fallbackLabel": "Community Helper, Volunteering & Civic Layer",
      "descriptionKey": "eco.stage.3",
      "fallbackDescription": "Direct assistance, Charity Zones, volunteering initiatives, and civic safety reporting.",
      "focusElementIds": [
        "eco-pillar-community",
        "eco-link-community"
      ],
      "durationMs": 3200
    },
    {
      "index": 4,
      "id": "stage-unified",
      "labelKey": "eco.stage.4",
      "fallbackLabel": "One Synchronized Ecosystem",
      "descriptionKey": "eco.stage.4",
      "fallbackDescription": "Shared phone-first identity, navigation, messaging, governance, and real-time map sync.",
      "focusElementIds": [
        "eco-core-map",
        "eco-shared-infra"
      ],
      "durationMs": 3600
    }
  ],
  "controllableElements": [
    {
      "id": "eco-core-map",
      "label": "Unified Living Map Core",
      "category": "Core"
    },
    {
      "id": "eco-pillar-ads",
      "label": "Pillar 1: Geospatial Advertising",
      "category": "Pillar"
    },
    {
      "id": "eco-pillar-commerce",
      "label": "Pillar 2: Commerce & Services",
      "category": "Pillar"
    },
    {
      "id": "eco-pillar-community",
      "label": "Pillar 3: Community & Civic",
      "category": "Pillar"
    },
    {
      "id": "eco-shared-infra",
      "label": "Shared Infrastructure Layer",
      "category": "Infrastructure"
    },
    {
      "id": "eco-status-legend",
      "label": "Live vs. Vision Status Legend",
      "category": "Governance"
    }
  ],
  "controllableElementIds": [
    "eco-core-map",
    "eco-pillar-ads",
    "eco-pillar-commerce",
    "eco-pillar-community",
    "eco-shared-infra",
    "eco-status-legend"
  ],
  "parameters": [
    {
      "key": "activeLayer",
      "label": "Map Layer Focus",
      "type": "select",
      "value": "all",
      "options": [
        {
          "value": "all",
          "label": "All Ecosystems Active"
        },
        {
          "value": "ads",
          "label": "Advertising Zones Only"
        },
        {
          "value": "commerce",
          "label": "Stores & Services Only"
        },
        {
          "value": "community",
          "label": "Community & Civic Only"
        }
      ]
    },
    {
      "key": "showStatusBadges",
      "label": "Show Vision vs. Live Labels",
      "type": "boolean",
      "value": true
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
    "eco.title",
    "eco.pillar.ads",
    "eco.pillar.commerce",
    "eco.pillar.community",
    "eco.core"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-002",
    "VIS-PILOT-004",
    "VIS-PILOT-008"
  ],
  "containsHypotheticalData": false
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
