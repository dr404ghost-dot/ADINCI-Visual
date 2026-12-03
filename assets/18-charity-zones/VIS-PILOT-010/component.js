/**
 * Standalone Portable Visual Component: VIS-PILOT-010 (Charity Zones & Charity Advertising Revenue)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-010",
  "title": "Charity Zones & Charity Advertising Revenue",
  "titleKey": "char.title",
  "subtitle": "Three-way comparison (Commercial vs. Community Mode vs. Hexagonal Charity Zone) & locked 100 / 0 / 0 revenue flow",
  "ecosystem": "community-civic-governance",
  "sector": "18. Community Mode & Charity Zones",
  "chapterRef": "Chapter 18 & V15 Items 25–26",
  "v15Ref": "V15 Items 25–26 (Community Mode & Charity Zones)",
  "sourceDocumentSection": "Chapter 18 & V15 Items 25–26 | V15 Items 25–26 (Community Mode & Charity Zones)",
  "feature": "Hexagonal Charity Zones & 100% Revenue Model",
  "subFeature": "Zone Classification Distinction & Lawful Payout Gate",
  "description": "Clarifies the structural and financial separation between an ordinary Commercial Zone, a commercial zone temporarily in Community Mode (e.g. Ramadan meals, standard commercial terms unchanged), and a free Hexagonal Charity Zone operated by a verified nonprofit where 100% of verified consumed ad value flows to the charity (0% user cash, 0% ADINCI commission), guarded by a lawful payout readiness gate.",
  "semanticKeywords": [
    "charity zone",
    "hexagon",
    "100%",
    "community mode",
    "nonprofit",
    "zero commission",
    "payout gate"
  ],
  "investorQuestions": [
    "How do charities raise money through ADINCI without platform custody of direct donations?",
    "What is the difference between Community Mode and a Charity Zone?",
    "What happens to unused campaign budget in a Charity Zone?"
  ],
  "voiceGuidance": "Compare all three zone types side by side at Stage 0. At Stage 2, emphasize the locked founder rule: 100% of verified consumed ad value goes to the charity, 0% to the user (who knowingly donates time), and 0% ADINCI commission. Clarify that unused budget is NOT converted into a donation and direct donations remain off-platform in V1.",
  "presentationSequence": 10,
  "isPilot": true,
  "templateId": "pilot-charity-zones",
  "format": "Comparison Matrix",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/18-charity-zones/VIS-PILOT-010/scene.svg",
  "componentPath": "assets/18-charity-zones/VIS-PILOT-010/component.js",
  "thumbnailPath": "assets/18-charity-zones/VIS-PILOT-010/thumbnail.svg",
  "animationPath": "assets/18-charity-zones/VIS-PILOT-010/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "char-stage-compare",
      "labelKey": "char.commercial",
      "fallbackLabel": "Three Distinct Zone Classifications",
      "descriptionKey": "char.commercial",
      "fallbackDescription": "Commercial Zone vs. Community Mode (temporary free service, unchanged lease) vs. Hexagonal Charity Zone.",
      "focusElementIds": [
        "char-col-commercial",
        "char-col-community",
        "char-col-charity"
      ],
      "durationMs": 3200
    },
    {
      "index": 1,
      "id": "char-stage-participate",
      "labelKey": "char.zero_user",
      "fallbackLabel": "Three-Party Social Contribution",
      "descriptionKey": "char.zero_user",
      "fallbackDescription": "Advertiser funds budget, user knowingly donates attention (0% personal cash), ADINCI waives 0% commission.",
      "focusElementIds": [
        "char-flow-diagram",
        "char-zero-badges"
      ],
      "durationMs": 3200
    },
    {
      "index": 2,
      "id": "char-stage-100pct",
      "labelKey": "char.flow",
      "fallbackLabel": "100% Verified Consumed Value to Charity",
      "descriptionKey": "char.flow",
      "fallbackDescription": "Example: TND 1,000 fully consumed = TND 1,000 equivalent in charity coins. Unused reserve is not a donation.",
      "focusElementIds": [
        "char-100-meter",
        "char-unused-note"
      ],
      "durationMs": 3200
    },
    {
      "index": 3,
      "id": "char-stage-gate",
      "labelKey": "char.gate",
      "fallbackLabel": "Lawful Payout Readiness Gate",
      "descriptionKey": "char.gate",
      "fallbackDescription": "Withdrawable entitlements require verified charity status, lawful country payout path, and external fee resolution.",
      "focusElementIds": [
        "char-payout-gate",
        "char-noncustodial-note"
      ],
      "durationMs": 3200
    }
  ],
  "controllableElements": [
    {
      "id": "char-col-commercial",
      "label": "Ordinary Commercial Zone",
      "category": "Comparison"
    },
    {
      "id": "char-col-community",
      "label": "Community Mode Overlay",
      "category": "Comparison"
    },
    {
      "id": "char-col-charity",
      "label": "Hexagonal Charity Zone",
      "category": "Comparison"
    },
    {
      "id": "char-flow-diagram",
      "label": "100 / 0 / 0 Value Flow",
      "category": "Finance"
    },
    {
      "id": "char-zero-badges",
      "label": "0% User / 0% Commission Rules",
      "category": "Rule"
    },
    {
      "id": "char-100-meter",
      "label": "Verified Consumption Allocation",
      "category": "Finance"
    },
    {
      "id": "char-payout-gate",
      "label": "Lawful Country Payout Gate",
      "category": "Compliance"
    }
  ],
  "controllableElementIds": [
    "char-col-commercial",
    "char-col-community",
    "char-col-charity",
    "char-flow-diagram",
    "char-zero-badges",
    "char-100-meter",
    "char-payout-gate"
  ],
  "parameters": [
    {
      "key": "charityBudgetTnd",
      "label": "Illustrative Charity Campaign Budget",
      "type": "number",
      "value": 1000,
      "min": 200,
      "max": 20000,
      "step": 200,
      "unit": "TND eq. (example)",
      "hypothetical": true
    },
    {
      "key": "consumedPct",
      "label": "Verified Consumed Portion",
      "type": "number",
      "value": 100,
      "min": 20,
      "max": 100,
      "step": 10,
      "unit": "%",
      "hypothetical": true
    },
    {
      "key": "payoutPathApproved",
      "label": "Country Lawful Payout Path Active",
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
    "char.title",
    "char.commercial",
    "char.community_mode",
    "char.charity_zone",
    "char.flow",
    "char.zero_user",
    "char.zero_fee",
    "char.gate"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-004",
    "VIS-PILOT-008",
    "VIS-PILOT-009"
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
