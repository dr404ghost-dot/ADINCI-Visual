/**
 * Standalone Portable Visual Component: VIS-PILOT-009 (Global Volunteering & Community Initiatives)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-009",
  "title": "Global Volunteering & Community Initiatives",
  "titleKey": "vol.title",
  "subtitle": "1,000 independent local Arbor Day initiatives rolling up into one deduplicated national campaign with survival follow-up",
  "ecosystem": "community-civic-governance",
  "sector": "20. Global Volunteering & Initiatives",
  "chapterRef": "Chapter 20 & V15 Item 32",
  "v15Ref": "V15 Items 32.1–32.4",
  "sourceDocumentSection": "Chapter 20 & V15 Item 32 | V15 Items 32.1–32.4",
  "feature": "Federated Volunteering & Mission Control",
  "subFeature": "National Campaign Deduplication, Teams, Resources & Passport",
  "description": "Visualizes how thousands of autonomous local teams, individuals, and organizations run Simple, Team, or Advanced initiatives without owning a leased zone, aggregating verified outcomes into national or global campaigns with zero double-counting, live QR attendance, resource tracking, and post-event survival verification.",
  "semanticKeywords": [
    "volunteering",
    "initiatives",
    "trees",
    "arbor day",
    "mission control",
    "volunteer passport",
    "deduplication"
  ],
  "investorQuestions": [
    "How can a national campaign coordinate 1,000 local groups without central bottlenecks or double-counting?",
    "How do you verify real impact instead of just counting RSVPs?",
    "What motivates long-term volunteer retention?"
  ],
  "voiceGuidance": "Explain the three organizational tiers (Simple / Team / Advanced) using the Enfidha 1,000-tree example scaling to a 1,000-initiative national Arbor Day campaign. Spotlight that registration does not equal attendance, and follow-up watering tasks verify tree survival months later.",
  "presentationSequence": 9,
  "isPilot": true,
  "templateId": "pilot-volunteering",
  "format": "Geospatial Operations Map",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/20-global-volunteering/VIS-PILOT-009/scene.svg",
  "componentPath": "assets/20-global-volunteering/VIS-PILOT-009/component.js",
  "thumbnailPath": "assets/20-global-volunteering/VIS-PILOT-009/thumbnail.svg",
  "animationPath": "assets/20-global-volunteering/VIS-PILOT-009/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "vol-stage-local",
      "labelKey": "vol.local",
      "fallbackLabel": "Autonomous Local Initiatives & Public QR",
      "descriptionKey": "vol.local",
      "fallbackDescription": "Individuals, teams, and NGOs launch local initiatives with shareable QR cards and no zone lease required.",
      "focusElementIds": [
        "vol-local-nodes",
        "vol-qr-join"
      ],
      "durationMs": 3000
    },
    {
      "index": 1,
      "id": "vol-stage-mission",
      "labelKey": "vol.mission",
      "fallbackLabel": "Mission Control: Teams, Leaders & Resources",
      "descriptionKey": "vol.mission",
      "fallbackDescription": "Organizers assign planting, irrigation, transport, and first-aid teams; track pledged vs. delivered saplings.",
      "focusElementIds": [
        "vol-mission-tree",
        "vol-resource-bars"
      ],
      "durationMs": 3200
    },
    {
      "index": 2,
      "id": "vol-stage-rollup",
      "labelKey": "vol.national",
      "fallbackLabel": "Deduplicated National Campaign Rollup",
      "descriptionKey": "vol.national",
      "fallbackDescription": "Independent local events optionally join a national campaign; verified results aggregate with zero duplicates.",
      "focusElementIds": [
        "vol-national-hub",
        "vol-local-nodes"
      ],
      "durationMs": 3400
    },
    {
      "index": 3,
      "id": "vol-stage-passport",
      "labelKey": "vol.followup",
      "fallbackLabel": "Survival Follow-Up & Volunteer Passport",
      "descriptionKey": "vol.followup",
      "fallbackDescription": "QR check-in verifies attendance; 3-month watering tasks confirm tree survival and issue verifiable Passport hours.",
      "focusElementIds": [
        "vol-survival-check",
        "vol-passport-card"
      ],
      "durationMs": 3200
    }
  ],
  "controllableElements": [
    {
      "id": "vol-national-hub",
      "label": "National Deduplicated Rollup Hub",
      "category": "Aggregation"
    },
    {
      "id": "vol-local-nodes",
      "label": "Autonomous Local Initiative Nodes",
      "category": "Network"
    },
    {
      "id": "vol-qr-join",
      "label": "Public Initiative QR Card",
      "category": "Acquisition"
    },
    {
      "id": "vol-mission-tree",
      "label": "Mission Control Role Tree",
      "category": "Operations"
    },
    {
      "id": "vol-resource-bars",
      "label": "Pledged vs. Delivered Resources",
      "category": "Logistics"
    },
    {
      "id": "vol-survival-check",
      "label": "3-Month Survival Follow-Up",
      "category": "Impact"
    },
    {
      "id": "vol-passport-card",
      "label": "Volunteer Passport Credential",
      "category": "Recognition"
    }
  ],
  "controllableElementIds": [
    "vol-national-hub",
    "vol-local-nodes",
    "vol-qr-join",
    "vol-mission-tree",
    "vol-resource-bars",
    "vol-survival-check",
    "vol-passport-card"
  ],
  "parameters": [
    {
      "key": "tierLevel",
      "label": "Organization Tier",
      "type": "select",
      "value": "advanced",
      "options": [
        {
          "value": "simple",
          "label": "Simple (Direct Sign-Up)"
        },
        {
          "value": "team",
          "label": "Team (Self-Select Teams)"
        },
        {
          "value": "advanced",
          "label": "Advanced (Leaders, Shifts, Sites)"
        }
      ]
    },
    {
      "key": "localInitiatives",
      "label": "Participating Local Initiatives",
      "type": "number",
      "value": 1000,
      "min": 10,
      "max": 2000,
      "step": 50,
      "unit": "sites (hypothetical)",
      "hypothetical": true
    },
    {
      "key": "survivalRatePct",
      "label": "Verified 3-Month Survival Rate",
      "type": "number",
      "value": 88,
      "min": 50,
      "max": 100,
      "step": 2,
      "unit": "% (simulated)",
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
    "vol.title",
    "vol.national",
    "vol.local",
    "vol.mission",
    "vol.resources",
    "vol.followup",
    "vol.passport"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-008",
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
