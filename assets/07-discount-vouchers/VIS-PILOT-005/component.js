/**
 * Standalone Portable Visual Component: VIS-PILOT-005 (Discount QR Code & Voucher Gifting)
 * Zero React dependencies · Zero AI API calls · 14-language RTL ready.
 */
import { renderPortableSceneSvg } from '../../../components/scene-renderers.js';

export const ASSET_METADATA = {
  "id": "VIS-PILOT-005",
  "title": "Discount QR Code & Voucher Gifting",
  "titleKey": "qr.title",
  "subtitle": "Acquisition funnel, transferable gift flow, atomic QR rotation & One User · One Campaign · One Voucher enforcement",
  "ecosystem": "financial-loyalty",
  "sector": "07. Discount QR & Vouchers",
  "chapterRef": "Chapter 07 & V15 Item 31",
  "v15Ref": "V15 Item 31 (Transferable Discount QR Codes)",
  "sourceDocumentSection": "Chapter 07 & V15 Item 31 | V15 Item 31 (Transferable Discount QR Codes)",
  "feature": "Transferable Discount Vouchers",
  "subFeature": "Atomic Transfer & Eligibility Guard",
  "description": "Illustrates customer acquisition via Discount QR Code and the documented perfume voucher gifting scenario. Demonstrates atomic server-validated QR rotation, expiry preservation, retention of viewing reward by the original viewer, and interactive rejection when a recipient already held, used, or gifted a voucher for that campaign.",
  "semanticKeywords": [
    "discount qr",
    "voucher",
    "gift",
    "transfer",
    "one user one campaign",
    "checker",
    "acquisition"
  ],
  "investorQuestions": [
    "What happens if a user receives a discount for a product they do not personally buy?",
    "How does ADINCI prevent voucher duplication or farming via gifting?",
    "Does gifting create a second cash reward?"
  ],
  "voiceGuidance": "Use the women’s perfume example from V15 Item 31. Step through acquisition, gifting, atomic QR invalidation/rotation, and in-store verification. Toggle Recipient Status to demonstrate how the One User · One Campaign · One Voucher rule safely rejects ineligible transfers while leaving the voucher intact with the sender.",
  "presentationSequence": 5,
  "isPilot": true,
  "templateId": "pilot-discount-qr",
  "format": "Interactive State Machine",
  "implementationStatus": "Approved Vision",
  "publicVisibility": "Public Approved",
  "approvalStatus": "approved",
  "version": "1.0.0",
  "filePath": "assets/07-discount-vouchers/VIS-PILOT-005/scene.svg",
  "componentPath": "assets/07-discount-vouchers/VIS-PILOT-005/component.js",
  "thumbnailPath": "assets/07-discount-vouchers/VIS-PILOT-005/thumbnail.svg",
  "animationPath": "assets/07-discount-vouchers/VIS-PILOT-005/animation.json",
  "stages": [
    {
      "index": 0,
      "id": "qr-stage-earn",
      "labelKey": "qr.sender",
      "fallbackLabel": "Ad Completion & Voucher Issued",
      "descriptionKey": "qr.sender",
      "fallbackDescription": "Viewer completes Discount QR ad (e.g. women’s perfume), keeps viewing reward, and gets voucher in My Vouchers.",
      "focusElementIds": [
        "qr-sender-card",
        "qr-old-token"
      ],
      "durationMs": 3000
    },
    {
      "index": 1,
      "id": "qr-stage-check",
      "labelKey": "qr.rule",
      "fallbackLabel": "Server Eligibility Gate",
      "descriptionKey": "qr.rule",
      "fallbackDescription": "Server checks One User · One Campaign · One Voucher ledger before allowing atomic transfer.",
      "focusElementIds": [
        "qr-eligibility-gate",
        "qr-sender-card",
        "qr-recipient-card"
      ],
      "durationMs": 3200
    },
    {
      "index": 2,
      "id": "qr-stage-rotate",
      "labelKey": "qr.new_code",
      "fallbackLabel": "Atomic QR Rotation & Transfer",
      "descriptionKey": "qr.new_code",
      "fallbackDescription": "Old QR and manual code invalidate permanently; new recipient-bound QR issues with original expiry.",
      "focusElementIds": [
        "qr-old-token",
        "qr-new-token",
        "qr-recipient-card"
      ],
      "durationMs": 3200
    },
    {
      "index": 3,
      "id": "qr-stage-redeem",
      "labelKey": "qr.checker",
      "fallbackLabel": "In-Store Checker Redemption",
      "descriptionKey": "qr.checker",
      "fallbackDescription": "Authorized branch checker scans recipient QR, confirms single redemption, and updates campaign analytics.",
      "focusElementIds": [
        "qr-checker-node",
        "qr-new-token"
      ],
      "durationMs": 3000
    }
  ],
  "controllableElements": [
    {
      "id": "qr-sender-card",
      "label": "Original Viewer Card",
      "category": "Actor"
    },
    {
      "id": "qr-eligibility-gate",
      "label": "One-Voucher Eligibility Engine",
      "category": "Rule"
    },
    {
      "id": "qr-old-token",
      "label": "Sender Original QR Token",
      "category": "Security"
    },
    {
      "id": "qr-new-token",
      "label": "Rotated Recipient QR Token",
      "category": "Security"
    },
    {
      "id": "qr-recipient-card",
      "label": "Gift Recipient Card",
      "category": "Actor"
    },
    {
      "id": "qr-checker-node",
      "label": "Authorized Branch Checker",
      "category": "Merchant"
    }
  ],
  "controllableElementIds": [
    "qr-sender-card",
    "qr-eligibility-gate",
    "qr-old-token",
    "qr-new-token",
    "qr-recipient-card",
    "qr-checker-node"
  ],
  "parameters": [
    {
      "key": "recipientEligibility",
      "label": "Recipient Campaign History",
      "type": "select",
      "value": "eligible",
      "options": [
        {
          "value": "eligible",
          "label": "Eligible (No Prior Voucher)"
        },
        {
          "value": "already_held",
          "label": "Ineligible (Already Holds Voucher)"
        },
        {
          "value": "previously_used",
          "label": "Ineligible (Previously Redeemed)"
        },
        {
          "value": "previously_gifted",
          "label": "Ineligible (Previously Gifted)"
        }
      ]
    },
    {
      "key": "allowTransfer",
      "label": "Campaign Allows Transfer",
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
    "qr.title",
    "qr.sender",
    "qr.recipient",
    "qr.old_code",
    "qr.new_code",
    "qr.checker",
    "qr.rule",
    "qr.rejected"
  ],
  "relatedAssetIds": [
    "VIS-PILOT-003",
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
