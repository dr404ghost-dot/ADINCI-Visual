/**
 * Standalone Portable Visual Component: VIS-PILOT-006 (Merchant Coin Redemption & Retention)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-006",
  "title": "Merchant Coin Redemption & Retention",
  "titleKey": "redeem.title",
  "subtitle": "Same-merchant reward accumulation (6 Spring Coffee ads → TND 10), branch Purchase QR & post-settlement ad reinvestment",
  "ecosystem": "financial-loyalty",
  "sector": "08. Merchant Coin Redemption",
  "chapterRef": "Chapter 08 & V15 Item 21",
  "v15Ref": "V15 Item 21 (Merchant Coin Redemption)",
  "sourceDocumentSection": "Chapter 08 & V15 Item 21 | V15 Item 21 (Merchant Coin Redemption)",
  "feature": "Merchant-Specific Reward Redemption",
  "subFeature": "Loyalty Retention Loop & Reinvestment Boundary",
  "description": "Visualizes how Merchant Coin Redemption turns repeated views into customer retention without duplicating rewards or mixing advertiser balances. Tracks six Spring Coffee ads accumulating TND 10 equivalent in a merchant-isolated bucket, verified via short-lived branch Purchase QR, with optional post-settlement budget reassignment.",
  "semanticKeywords": [
    "merchant redemption",
    "loyalty",
    "retention",
    "spring coffee",
    "purchase qr",
    "reinvestment",
    "bucket"
  ],
  "investorQuestions": [
    "How is Merchant Coin Redemption different from Discount QR Codes?",
    "Can a user spend rewards earned from Competitor B inside Store A?",
    "Does merchant reinvestment create double counting in platform revenue?"
  ],
  "voiceGuidance": "Contrast Acquisition (Discount QR) with Retention (Merchant Coin Redemption). Highlight the isolated advertiser bucket: rewards from other advertisers are blocked at Spring Coffee. Emphasize that spending uses the existing earned balance once, and reinvesting owed settlement is not counted as a new deposit.",
  "presentationSequence": 6,
  "isPilot": true,
  "templateId": "pilot-merchant-redemption",
  "format": "Interactive Process Diagram",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/08-merchant-redemption/VIS-PILOT-006/scene.svg",
  "componentPath": "assets/08-merchant-redemption/VIS-PILOT-006/component.js",
  "thumbnailPath": "assets/08-merchant-redemption/VIS-PILOT-006/thumbnail.svg",
  "animationPath": "assets/08-merchant-redemption/VIS-PILOT-006/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "redeem-stage-earn",
      "labelKey": "redeem.ads",
      "fallbackLabel": "Accumulate Same-Merchant Ad Rewards",
      "descriptionKey": "redeem.ads",
      "fallbackDescription": "User completes multiple eligible Spring Coffee ads across zones (e.g. 6 ads = TND 10 equivalent).",
      "focusElementIds": [
        "redeem-ads-stack",
        "redeem-merchant-bucket"
      ],
      "durationMs": 3000
    },
    {
      "index": 1,
      "id": "redeem-stage-isolation",
      "labelKey": "redeem.other",
      "fallbackLabel": "Strict Advertiser Bucket Isolation",
      "descriptionKey": "redeem.other",
      "fallbackDescription": "Rewards funded by other advertisers remain isolated and cannot be redeemed at Spring Coffee.",
      "focusElementIds": [
        "redeem-merchant-bucket",
        "redeem-other-bucket"
      ],
      "durationMs": 3000
    },
    {
      "index": 2,
      "id": "redeem-stage-checkout",
      "labelKey": "redeem.pos",
      "fallbackLabel": "Authorized Branch Purchase QR",
      "descriptionKey": "redeem.pos",
      "fallbackDescription": "Authorized staff generates short-lived Purchase QR; user scans & confirms; server debits once.",
      "focusElementIds": [
        "redeem-staff-qr",
        "redeem-server-debit"
      ],
      "durationMs": 3200
    },
    {
      "index": 3,
      "id": "redeem-stage-reinvest",
      "labelKey": "redeem.reinvest",
      "fallbackLabel": "Optional Post-Settlement Reinvestment",
      "descriptionKey": "redeem.reinvest",
      "fallbackDescription": "Settled merchant balance may optionally fund future campaigns without double-counting deposits.",
      "focusElementIds": [
        "redeem-reinvest-loop",
        "redeem-server-debit"
      ],
      "durationMs": 3200
    }
  ],
  "controllableElements": [
    {
      "id": "redeem-ads-stack",
      "label": "Completed Same-Merchant Ads",
      "category": "Accumulation"
    },
    {
      "id": "redeem-merchant-bucket",
      "label": "Spring Coffee Eligible Bucket",
      "category": "Ledger"
    },
    {
      "id": "redeem-other-bucket",
      "label": "Other Advertiser Isolated Bucket",
      "category": "Boundary"
    },
    {
      "id": "redeem-staff-qr",
      "label": "Branch Staff Purchase QR",
      "category": "Checkout"
    },
    {
      "id": "redeem-server-debit",
      "label": "Single Server-Verified Debit",
      "category": "Settlement"
    },
    {
      "id": "redeem-reinvest-loop",
      "label": "Post-Settlement Ad Reinvestment",
      "category": "Retention"
    }
  ],
  "controllableElementIds": [
    "redeem-ads-stack",
    "redeem-merchant-bucket",
    "redeem-other-bucket",
    "redeem-staff-qr",
    "redeem-server-debit",
    "redeem-reinvest-loop"
  ],
  "parameters": [
    {
      "key": "completedAds",
      "label": "Completed Merchant Ads",
      "type": "number",
      "value": 6,
      "min": 1,
      "max": 12,
      "step": 1,
      "unit": "ads (example)",
      "hypothetical": true
    },
    {
      "key": "tndPerAd",
      "label": "Illustrative Reward / Ad",
      "type": "number",
      "value": 1.67,
      "min": 0.5,
      "max": 5,
      "step": 0.25,
      "unit": "TND eq.",
      "hypothetical": true
    },
    {
      "key": "reinvestEnabled",
      "label": "Reassign Settled Amount to Ads",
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
    "redeem.title",
    "redeem.ads",
    "redeem.bucket",
    "redeem.other",
    "redeem.pos",
    "redeem.debit",
    "redeem.reinvest"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-004",
    "VIS-PILOT-005",
    "VIS-PILOT-007"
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
