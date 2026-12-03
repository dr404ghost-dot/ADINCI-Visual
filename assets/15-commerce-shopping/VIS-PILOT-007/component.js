/**
 * Standalone Portable Visual Component: VIS-PILOT-007 (Commerce & Live Personal Shopping)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-007",
  "title": "Commerce & Live Personal Shopping",
  "titleKey": "comm.title",
  "subtitle": "Zone/Enterprise stores, 4 fulfillment modes, multi-store live checklist, substitute approval & shopper financial capacity",
  "ecosystem": "navigation-commerce-services",
  "sector": "16. Delivery & Personal Shopping",
  "chapterRef": "Chapter 15 & Chapter 16",
  "v15Ref": "V15 Items 29.1–29.5",
  "sourceDocumentSection": "Chapter 15 & Chapter 16 | V15 Items 29.1–29.5",
  "feature": "Multi-Store Live Personal Shopping",
  "subFeature": "Fulfillment Modes, Barcode Checklist, Capacity & Trusted Partners",
  "description": "Animates end-to-end local commerce from discovering Zone Stores and Enterprise branches to building a multi-store mission (Aziza + Felfoul + Custom Unregistered Store). Highlights live item checking, unavailable substitute approval gate, worker financial advance capacity (e.g. TND 50 student cap), and Trusted Delivery Partner limits (e.g. TND 300).",
  "semanticKeywords": [
    "commerce",
    "zone store",
    "enterprise catalog",
    "personal shopper",
    "multi-store",
    "barcode",
    "delivery",
    "capacity"
  ],
  "investorQuestions": [
    "How does ADINCI Commerce work for shops that are not even registered yet?",
    "What happens if a grocery item is out of stock during live shopping?",
    "How do student couriers handle cash limits safely?"
  ],
  "voiceGuidance": "Walk through the 4 fulfillment modes, then animate the multi-store route. Spotlight the Substitute Approval Gate (no silent cost additions) and adjust the Shopper Capacity slider to show how a student capping advances at TND 50 is matched safely while trusted partners can handle merchant-agreed COD limits without ADINCI acting as a lender.",
  "presentationSequence": 7,
  "isPilot": true,
  "templateId": "pilot-commerce-shopping",
  "format": "Animated User Journey",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/15-commerce-shopping/VIS-PILOT-007/scene.svg",
  "componentPath": "assets/15-commerce-shopping/VIS-PILOT-007/component.js",
  "thumbnailPath": "assets/15-commerce-shopping/VIS-PILOT-007/thumbnail.svg",
  "animationPath": "assets/15-commerce-shopping/VIS-PILOT-007/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "comm-stage-build",
      "labelKey": "comm.store_a",
      "fallbackLabel": "Multi-Store Order & Custom List",
      "descriptionKey": "comm.store_a",
      "fallbackDescription": "Customer combines Enterprise branch (Aziza), Zone Store (Felfoul), and a custom list for an unregistered shop.",
      "focusElementIds": [
        "comm-stop-aziza",
        "comm-stop-felfoul",
        "comm-stop-custom"
      ],
      "durationMs": 3200
    },
    {
      "index": 1,
      "id": "comm-stage-match",
      "labelKey": "comm.capacity",
      "fallbackLabel": "Capacity & Fulfillment Mode Matching",
      "descriptionKey": "comm.capacity",
      "fallbackDescription": "System matches order value against shopper’s voluntary advance capacity or merchant trusted partner list.",
      "focusElementIds": [
        "comm-capacity-meter",
        "comm-shopper-node"
      ],
      "durationMs": 3200
    },
    {
      "index": 2,
      "id": "comm-stage-live",
      "labelKey": "comm.sub_gate",
      "fallbackLabel": "Live Checklist & Substitute Approval",
      "descriptionKey": "comm.sub_gate",
      "fallbackDescription": "Shopper scans barcodes live; unavailable item pauses for customer photo/price approval before checkout.",
      "focusElementIds": [
        "comm-substitute-gate",
        "comm-checklist"
      ],
      "durationMs": 3400
    },
    {
      "index": 3,
      "id": "comm-stage-deliver",
      "labelKey": "comm.delivery",
      "fallbackLabel": "Consented Delivery & Verified Completion",
      "descriptionKey": "comm.delivery",
      "fallbackDescription": "Live tracking active only during task; delivery confirmed, payment settled directly in Services V1.",
      "focusElementIds": [
        "comm-delivery-track",
        "comm-customer-home"
      ],
      "durationMs": 3000
    }
  ],
  "controllableElements": [
    {
      "id": "comm-stop-aziza",
      "label": "Enterprise Branch (Aziza)",
      "category": "Store"
    },
    {
      "id": "comm-stop-felfoul",
      "label": "Zone Store (Felfoul)",
      "category": "Store"
    },
    {
      "id": "comm-stop-custom",
      "label": "Custom Unregistered Shop",
      "category": "Store"
    },
    {
      "id": "comm-capacity-meter",
      "label": "Worker Financial Capacity Meter",
      "category": "Matching"
    },
    {
      "id": "comm-substitute-gate",
      "label": "Substitute Approval Gate",
      "category": "Verification"
    },
    {
      "id": "comm-checklist",
      "label": "Live Barcode Shopping Checklist",
      "category": "Execution"
    },
    {
      "id": "comm-delivery-track",
      "label": "Consented Live Delivery Path",
      "category": "Delivery"
    }
  ],
  "controllableElementIds": [
    "comm-stop-aziza",
    "comm-stop-felfoul",
    "comm-stop-custom",
    "comm-capacity-meter",
    "comm-substitute-gate",
    "comm-checklist",
    "comm-delivery-track"
  ],
  "parameters": [
    {
      "key": "fulfillmentMode",
      "label": "Fulfillment Mode",
      "type": "select",
      "value": "personal_shopper",
      "options": [
        {
          "value": "personal_shopper",
          "label": "Customer-Selected Personal Shopper"
        },
        {
          "value": "store_pickup",
          "label": "In-Store Pickup"
        },
        {
          "value": "store_staff",
          "label": "Store Staff Delivery"
        },
        {
          "value": "trusted_courier",
          "label": "Merchant Trusted Partner"
        }
      ]
    },
    {
      "key": "orderTotalTnd",
      "label": "Illustrative Basket Value",
      "type": "number",
      "value": 45,
      "min": 15,
      "max": 350,
      "step": 5,
      "unit": "TND (example)",
      "hypothetical": true
    },
    {
      "key": "workerCapTnd",
      "label": "Worker Advance Capacity Limit",
      "type": "number",
      "value": 50,
      "min": 20,
      "max": 300,
      "step": 10,
      "unit": "TND",
      "hypothetical": true
    },
    {
      "key": "substituteApproved",
      "label": "Customer Approves Substitute",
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
    "comm.title",
    "comm.store_a",
    "comm.store_b",
    "comm.store_c",
    "comm.shopper",
    "comm.sub_gate",
    "comm.capacity",
    "comm.delivery"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-001",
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
