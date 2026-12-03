/**
 * ADINCI Portable Scene Renderers v2.0.0
 * Zero-dependency ES module producing sanitized interactive SVGs for all approved flagship pilots.
 */

export function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function sanitizePortableSvg(rawSvg) {
  return String(rawSvg || '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '')
    .replace(/<foreignObject\b[^<]*(?:(?!<\/foreignObject>)<[^<]*)*<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|xlink:href)\s*=\s*["']\s*(javascript:|data:text\/html)[^"']*["']/gi, '');
}

const NUMBER_LOCALES = {
  en: 'en-US', ar: 'ar-TN', fr: 'fr-FR', it: 'it-IT', zh: 'zh-CN', ru: 'ru-RU',
  de: 'de-DE', es: 'es-ES', pt: 'pt-BR', ja: 'ja-JP', ko: 'ko-KR', tr: 'tr-TR',
  hi: 'hi-IN', id: 'id-ID',
};

function fmtNum(val, locale, maxFrac = 0) {
  try {
    return new Intl.NumberFormat(NUMBER_LOCALES[locale] || 'en-US', {
      maximumFractionDigits: maxFrac,
    }).format(val);
  } catch {
    return Number(val).toLocaleString('en-US', { maximumFractionDigits: maxFrac });
  }
}

function elStyle(id, highlightedId, focusIds) {
  const isDirect = highlightedId === id;
  const isFocus = !highlightedId && focusIds.includes(id);
  const isDim = highlightedId !== null && highlightedId !== id;
  const isStageDim = highlightedId === null && focusIds.length > 0 && !focusIds.includes(id);
  return {
    opacity: isDim ? 0.36 : isStageDim ? 0.8 : 1,
    stroke: isDirect ? '#0066FF' : isFocus ? '#00A3FF' : null,
    sw: isDirect ? 3 : isFocus ? 2.2 : null,
    cls: isDirect ? 'adinci-el adinci-el-highlighted' : isFocus ? 'adinci-el adinci-el-focused' : 'adinci-el',
  };
}

function makeT(locale, translationsByLocale) {
  return (key, fallback) =>
    translationsByLocale?.[locale]?.[key] || translationsByLocale?.en?.[key] || fallback;
}

export function renderPortableSceneSvg(asset, state = {}, translationsByLocale = {}) {
  const stage = Math.max(0, Math.min((asset.stages?.length ?? 1) - 1, Number(state.stage) || 0));
  const highlightedId = state.highlightedElementId || null;
  const locale = state.language || 'en';
  const params = state.params || {};
  const focus = asset.stages?.[stage]?.focusElementIds ?? [];
  const t = makeT(locale, translationsByLocale);
  const rawTitle = asset.customOverrides?.title ?? t(asset.titleKey, asset.title);
  let body = '';

  switch (asset.templateId) {
    case 'pilot-ecosystem': {
      const activeLayer = String(params.activeLayer ?? 'all');
      const showStatus = params.showStatusBadges !== false;
      const core = elStyle('eco-core-map', highlightedId, focus);
      const ads = elStyle('eco-pillar-ads', highlightedId, focus);
      const comm = elStyle('eco-pillar-commerce', highlightedId, focus);
      const help = elStyle('eco-pillar-community', highlightedId, focus);
      const infra = elStyle('eco-shared-infra', highlightedId, focus);
      const legend = elStyle('eco-status-legend', highlightedId, focus);
      const adsOp = activeLayer === 'all' || activeLayer === 'ads' ? ads.opacity : 0.2;
      const commOp = activeLayer === 'all' || activeLayer === 'commerce' ? comm.opacity : 0.2;
      const helpOp = activeLayer === 'all' || activeLayer === 'community' ? help.opacity : 0.2;
      body = `<defs>
    <pattern id="eco-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E2E8F0" stroke-width="0.7" /></pattern>
    <radialGradient id="eco-core-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#0066FF" stop-opacity="0.16" /><stop offset="100%" stop-color="#0066FF" stop-opacity="0" /></radialGradient>
  </defs>
  <rect width="960" height="540" fill="#FFFFFF" />
  <rect width="960" height="540" fill="url(#eco-grid)" opacity="0.65" />
  <g>
    <path id="eco-link-ads" d="M 480 206 C 380 206, 310 175, 298 164" fill="none" stroke="#0066FF" stroke-width="${stage === 1 || stage === 4 ? 3 : 2}" class="adinci-dash-flow" opacity="${adsOp}" />
    <path id="eco-link-commerce" d="M 480 206 C 580 206, 650 175, 662 164" fill="none" stroke="#0284C7" stroke-width="${stage === 2 || stage === 4 ? 3 : 2}" class="adinci-dash-flow" opacity="${commOp}" />
    <path id="eco-link-community" d="M 480 282 L 480 344" fill="none" stroke="#059669" stroke-width="${stage === 3 || stage === 4 ? 3 : 2}" class="adinci-dash-flow" opacity="${helpOp}" />
  </g>
  <g id="eco-core-map" data-adinci-element="eco-core-map" class="${core.cls}" style="opacity:${core.opacity};cursor:pointer">
    <circle cx="480" cy="206" r="106" fill="url(#eco-core-glow)" />
    <circle cx="480" cy="206" r="88" fill="none" stroke="#00A3FF" stroke-width="1.2" stroke-dasharray="5 5" class="adinci-radar-ring" />
    <circle cx="480" cy="206" r="74" fill="#0A192F" stroke="${core.stroke ?? '#0066FF'}" stroke-width="${core.sw ?? 2.5}" />
    <text x="480" y="176" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="700">ADINCI</text>
    <rect x="348" y="292" width="264" height="28" rx="7" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2" />
    <text x="480" y="310" text-anchor="middle" fill="#0A192F" font-size="11.5" font-weight="700" data-i18n-key="eco.core">${escapeXml(t('eco.core', 'Unified Living Map & Shared Identity'))}</text>
  </g>
  <g id="eco-pillar-ads" data-adinci-element="eco-pillar-ads" class="${ads.cls}" style="opacity:${adsOp};cursor:pointer">
    <rect x="46" y="78" width="252" height="168" rx="14" fill="#FFFFFF" stroke="${ads.stroke ?? '#CBD5E1'}" stroke-width="${ads.sw ?? 1.5}" />
    <text x="114" y="112" fill="#0066FF" font-size="11" font-weight="600">PILLAR 01</text>
    <text x="114" y="130" fill="#0A192F" font-size="15" font-weight="700" data-i18n-key="eco.pillar.ads">${escapeXml(t('eco.pillar.ads', 'Geospatial Advertising'))}</text>
    <text x="64" y="160" fill="#475569" font-size="12">• Micro-Zones &amp; Macro-Zones</text>
    <text x="64" y="180" fill="#475569" font-size="12">• Destination Visit Ads &amp; Billboards</text>
    <text x="64" y="200" fill="#475569" font-size="12">• Discount QR &amp; Coin Redemption</text>
  </g>
  <g id="eco-pillar-commerce" data-adinci-element="eco-pillar-commerce" class="${comm.cls}" style="opacity:${commOp};cursor:pointer">
    <rect x="662" y="78" width="252" height="168" rx="14" fill="#FFFFFF" stroke="${comm.stroke ?? '#CBD5E1'}" stroke-width="${comm.sw ?? 1.5}" />
    <text x="730" y="112" fill="#0284C7" font-size="11" font-weight="600">PILLAR 02</text>
    <text x="730" y="130" fill="#0A192F" font-size="15" font-weight="700" data-i18n-key="eco.pillar.commerce">${escapeXml(t('eco.pillar.commerce', 'Commerce & Services'))}</text>
    <text x="680" y="160" fill="#475569" font-size="12">• Zone Stores &amp; Enterprise Catalogs</text>
    <text x="680" y="180" fill="#475569" font-size="12">• Live Personal Shopper &amp; Barcodes</text>
    <text x="680" y="200" fill="#475569" font-size="12">• ADINCI Services (0% V1 Fee)</text>
  </g>
  <g id="eco-pillar-community" data-adinci-element="eco-pillar-community" class="${help.cls}" style="opacity:${helpOp};cursor:pointer">
    <rect x="312" y="344" width="336" height="108" rx="14" fill="#FFFFFF" stroke="${help.stroke ?? '#CBD5E1'}" stroke-width="${help.sw ?? 1.5}" />
    <text x="334" y="370" fill="#059669" font-size="11" font-weight="600">PILLAR 03 · ZERO-COMMISSION SOCIAL LAYER</text>
    <text x="334" y="392" fill="#0A192F" font-size="15" font-weight="700" data-i18n-key="eco.pillar.community">${escapeXml(t('eco.pillar.community', 'Community & Civic Intelligence'))}</text>
    <text x="334" y="416" fill="#475569" font-size="12">Community Helper · Charity Zones (100/0/0) · Volunteering</text>
  </g>
  <g id="eco-shared-infra" data-adinci-element="eco-shared-infra" class="${infra.cls}" style="opacity:${infra.opacity};cursor:pointer">
    <rect x="46" y="468" width="868" height="46" rx="10" fill="#F8FAFC" stroke="${infra.stroke ?? '#CBD5E1'}" stroke-width="${infra.sw ?? 1.2}" />
    <text x="66" y="496" fill="#0A192F" font-size="12" font-weight="700">SHARED CORE: Phone-First Identity · Offline Navigation · Messages · Governance</text>
  </g>
  <g id="eco-status-legend" data-adinci-element="eco-status-legend" class="${legend.cls}" style="opacity:${showStatus ? legend.opacity : 0};cursor:pointer">
    <text x="46" y="42" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="eco.title">${escapeXml(rawTitle)}</text>
    <text x="914" y="42" text-anchor="end" fill="#475569" font-size="11">${escapeXml(t('badge.vision', 'Approved Product Vision'))} · Layer: ${escapeXml(activeLayer.toUpperCase())}</text>
  </g>`;
      break;
    }
    case 'pilot-geofencing': {
      const is3D = String(params.mapStyle ?? 'standard3d') === 'standard3d';
      const radiusM = Number(params.zoneRadiusLabel ?? 350);
      const userCoords = [{ x: 118, y: 404 }, { x: 245, y: 344 }, { x: 382, y: 274 }, { x: 406, y: 262 }, { x: 416, y: 254 }][Math.min(4, stage)];
      const micro = elStyle('geo-micro-zone', highlightedId, focus);
      const macro = elStyle('geo-macro-zone', highlightedId, focus);
      const charity = elStyle('geo-charity-hex', highlightedId, focus);
      const civic = elStyle('geo-civic-pin', highlightedId, focus);
      const user = elStyle('geo-user-marker', highlightedId, focus);
      const ad = elStyle('geo-ad-popup', highlightedId, focus);
      const reward = elStyle('geo-reward-badge', highlightedId, focus);
      body = `<rect width="960" height="540" fill="${is3D ? '#F8FAFC' : '#EEF2F6'}" />
  <g stroke="${is3D ? '#E2E8F0' : '#CBD5E1'}" stroke-width="14" stroke-linecap="round" fill="none">
    <path d="M 40 430 L 920 140" /><path d="M 40 240 L 920 420" /><path d="M 220 60 L 420 510" /><path d="M 560 50 L 760 510" />
  </g>
  <g id="geo-macro-zone" data-adinci-element="geo-macro-zone" class="${macro.cls}" style="opacity:${macro.opacity};cursor:pointer">
    <circle cx="658" cy="228" r="110" fill="#00A3FF" fill-opacity="0.1" stroke="${macro.stroke ?? '#0284C7'}" stroke-width="${macro.sw ?? 2}" stroke-dasharray="8 5" />
    <text x="658" y="138" text-anchor="middle" fill="#0369A1" font-size="12" font-weight="700" data-i18n-key="geo.macro">${escapeXml(t('geo.macro', 'Macro-Zone (Broader Circle)'))}</text>
    <text x="658" y="154" text-anchor="middle" fill="#475569" font-size="10.5">~${escapeXml(fmtNum(radiusM, locale))}m (hypothetical)</text>
  </g>
  <g id="geo-micro-zone" data-adinci-element="geo-micro-zone" class="${micro.cls}" style="opacity:${micro.opacity};cursor:pointer">
    <rect x="324" y="194" width="156" height="130" rx="10" fill="#0066FF" fill-opacity="${stage >= 2 ? 0.18 : 0.1}" stroke="${micro.stroke ?? '#0066FF'}" stroke-width="${micro.sw ?? 2.5}" />
    <text x="402" y="344" text-anchor="middle" fill="#0066FF" font-size="12" font-weight="700" data-i18n-key="geo.micro">${escapeXml(t('geo.micro', 'Micro-Zone (Commercial Square)'))}</text>
  </g>
  <g id="geo-charity-hex" data-adinci-element="geo-charity-hex" class="${charity.cls}" style="opacity:${charity.opacity};cursor:pointer">
    <polygon points="780,350 832,378 832,434 780,462 728,434 728,378" fill="#059669" fill-opacity="0.12" stroke="${charity.stroke ?? '#059669'}" stroke-width="${charity.sw ?? 2.2}" />
    <text x="780" y="404" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">100% CHARITY</text>
  </g>
  <g id="geo-civic-pin" data-adinci-element="geo-civic-pin" class="${civic.cls}" style="opacity:${civic.opacity};cursor:pointer">
    <circle cx="634" cy="276" r="14" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5" />
    <text x="634" y="280" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">!</text>
    <rect x="654" y="262" width="164" height="28" rx="6" fill="#FFFFFF" stroke="#FCA5A5" />
    <text x="664" y="280" fill="#991B1B" font-size="10.5" font-weight="600" data-i18n-key="geo.civic">${escapeXml(t('geo.civic', 'Civic Safety Pin (Independent)'))}</text>
  </g>
  <path id="geo-trajectory" d="M 118 404 L 416 254" fill="none" stroke="#0066FF" stroke-width="3" class="adinci-dash-flow" />
  <g id="geo-user-marker" data-adinci-element="geo-user-marker" class="${user.cls}" transform="translate(${userCoords.x}, ${userCoords.y})" style="opacity:${user.opacity};cursor:pointer">
    <circle cx="0" cy="0" r="24" fill="#0066FF" fill-opacity="0.18" class="adinci-radar-ring" />
    <circle cx="0" cy="0" r="12" fill="#0066FF" stroke="#FFFFFF" stroke-width="3" />
    <rect x="-64" y="18" width="128" height="22" rx="6" fill="#0A192F" />
    <text x="0" y="33" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="600" data-i18n-key="geo.user">${escapeXml(t('geo.user', 'Mobile User (Consented GPS)'))}</text>
  </g>
  <g id="geo-ad-popup" data-adinci-element="geo-ad-popup" class="${ad.cls}" style="opacity:${stage >= 2 ? ad.opacity : 0.25};cursor:pointer">
    <rect x="44" y="78" width="244" height="112" rx="12" fill="#FFFFFF" stroke="${ad.stroke ?? '#0066FF'}" stroke-width="${ad.sw ?? 1.8}" />
    <text x="62" y="102" fill="#0066FF" font-size="10.5" font-weight="700">${stage >= 2 ? 'BOUNDARY ENTERED · DISCOVERED' : 'AWAITING ENTRY'}</text>
    <text x="62" y="124" fill="#0A192F" font-size="14" font-weight="700" data-i18n-key="geo.ad_card">${escapeXml(t('geo.ad_card', 'Qualifying Campaign Discovered'))}</text>
  </g>
  <g id="geo-reward-badge" data-adinci-element="geo-reward-badge" class="${reward.cls}" style="opacity:${stage >= 4 ? reward.opacity : 0.22};cursor:pointer">
    <rect x="44" y="468" width="560" height="46" rx="10" fill="${stage >= 4 ? '#ECFDF5' : '#FFFFFF'}" stroke="${reward.stroke ?? (stage >= 4 ? '#059669' : '#CBD5E1')}" stroke-width="${reward.sw ?? 1.5}" />
    <text x="64" y="496" fill="${stage >= 4 ? '#047857' : '#475569'}" font-size="12.5" font-weight="700">${escapeXml(stage >= 4 ? '✓ ' + t('geo.reward', 'Verified Completion Reward') : t('geo.notice', 'Entry alone does not issue reward — qualifying action required'))}</text>
  </g>
  <text x="44" y="42" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="geo.title">${escapeXml(rawTitle)}</text>
  <text x="916" y="42" text-anchor="end" fill="#475569" font-size="11">${is3D ? 'Mapbox Standard 3D Concept' : 'Flat Satellite View'}</text>`;
      break;
    }
    case 'pilot-visit-ad': {
      const dwellSeconds = Number(params.dwellSeconds ?? 60);
      const offlineMode = Boolean(params.offlineMode);
      const capture = elStyle('visit-capture-zone', highlightedId, focus);
      const dest = elStyle('visit-dest-zone', highlightedId, focus);
      const nav = elStyle('visit-nav-path', highlightedId, focus);
      const dwell = elStyle('visit-dwell-ring', highlightedId, focus);
      const gate = elStyle('visit-server-gate', highlightedId, focus);
      const reward = elStyle('visit-reward-status', highlightedId, focus);
      const circ = 2 * Math.PI * 38;
      const prog = stage >= 3 ? 1 : stage === 2 ? 0.72 : 0.08;
      body = `<rect width="960" height="540" fill="#FFFFFF" />
  <rect x="36" y="68" width="888" height="364" rx="16" fill="#F8FAFC" stroke="#E2E8F0" />
  <g id="visit-nav-path" data-adinci-element="visit-nav-path" class="${nav.cls}" style="opacity:${nav.opacity};cursor:pointer">
    <path d="M 224 256 C 340 170, 480 165, 626 242" fill="none" stroke="${nav.stroke ?? '#0066FF'}" stroke-width="${stage >= 1 ? 4 : 2.5}" class="${stage >= 1 ? 'adinci-dash-flow' : ''}" />
    <rect x="368" y="156" width="180" height="34" rx="8" fill="#0A192F" />
    <text x="458" y="177" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="600" data-i18n-key="visit.route">${escapeXml(t('visit.route', 'Direction Navigation Route'))}</text>
  </g>
  <g id="visit-capture-zone" data-adinci-element="visit-capture-zone" class="${capture.cls}" style="opacity:${capture.opacity};cursor:pointer">
    <rect x="84" y="188" width="176" height="136" rx="12" fill="#EFF6FF" stroke="${capture.stroke ?? '#0066FF'}" stroke-width="${capture.sw ?? 2.2}" />
    <text x="172" y="216" text-anchor="middle" fill="#0066FF" font-size="11" font-weight="700">STEP 1 · CAPTURE ZONE</text>
    <text x="172" y="242" text-anchor="middle" fill="#0A192F" font-size="13.5" font-weight="700" data-i18n-key="visit.capture">${escapeXml(t('visit.capture', 'Capture Area (Aziza)'))}</text>
  </g>
  <g id="visit-dest-zone" data-adinci-element="visit-dest-zone" class="${dest.cls}" style="opacity:${dest.opacity};cursor:pointer">
    <rect x="616" y="162" width="260" height="198" rx="14" fill="#FFFFFF" stroke="${dest.stroke ?? '#059669'}" stroke-width="${dest.sw ?? 2.4}" />
    <text x="746" y="214" text-anchor="middle" fill="#0A192F" font-size="15" font-weight="700" data-i18n-key="visit.destination">${escapeXml(t('visit.destination', 'Visit Destination (Spring Coffee)'))}</text>
    <g id="visit-dwell-ring" data-adinci-element="visit-dwell-ring" class="${dwell.cls}" style="opacity:${dwell.opacity};cursor:pointer">
      <circle cx="746" cy="284" r="38" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="7" />
      <circle cx="746" cy="284" r="38" fill="none" stroke="${stage >= 3 ? '#059669' : '#0066FF'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${(circ * (1 - prog)).toFixed(2)}" transform="rotate(-90 746 284)" />
      <text x="746" y="280" text-anchor="middle" fill="#0A192F" font-size="15" font-weight="700">${escapeXml(fmtNum(dwellSeconds, locale))}s</text>
    </g>
  </g>
  <g id="visit-server-gate" data-adinci-element="visit-server-gate" class="${gate.cls}" style="opacity:${gate.opacity};cursor:pointer">
    <rect x="36" y="452" width="528" height="62" rx="12" fill="${offlineMode ? '#FFFBEB' : '#FFFFFF'}" stroke="${gate.stroke ?? (offlineMode ? '#D97706' : '#CBD5E1')}" stroke-width="${gate.sw ?? 1.5}" />
    <text x="56" y="476" fill="${offlineMode ? '#B45309' : '#0A192F'}" font-size="12" font-weight="700">${offlineMode ? 'OFFLINE RECORDING MODE (PENDING SYNC)' : 'ONLINE SERVER VERIFICATION GATE'}</text>
    <text x="56" y="498" fill="#475569" font-size="12">${escapeXml(offlineMode ? t('visit.offline', 'Offline Sync Pending Server Verification') : 'Checks campaign validity, GPS dwell integrity & deduplication.')}</text>
  </g>
  <g id="visit-reward-status" data-adinci-element="visit-reward-status" class="${reward.cls}" style="opacity:${reward.opacity};cursor:pointer">
    <rect x="582" y="452" width="342" height="62" rx="12" fill="${stage >= 3 && !offlineMode ? '#ECFDF5' : '#F8FAFC'}" stroke="${reward.stroke ?? (stage >= 3 && !offlineMode ? '#059669' : '#CBD5E1')}" stroke-width="${reward.sw ?? 1.5}" />
    <text x="602" y="476" fill="${stage >= 3 && !offlineMode ? '#047857' : '#0A192F'}" font-size="12" font-weight="700">${escapeXml(offlineMode ? 'Status: Pending Server Sync' : stage >= 3 ? t('visit.confirmed', 'Server Verified — Reward Eligible') : 'Status: Tracking Visit Journey')}</text>
  </g>
  <text x="36" y="42" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="visit.title">${escapeXml(rawTitle)}</text>`;
      break;
    }
    case 'pilot-discount-qr': {
      const recipientHistory = String(params.recipientEligibility ?? 'eligible');
      const allowTransfer = params.allowTransfer !== false;
      const accepted = allowTransfer && recipientHistory === 'eligible';
      const rotated = stage >= 2 && accepted;
      const sender = elStyle('qr-sender-card', highlightedId, focus);
      const gate = elStyle('qr-eligibility-gate', highlightedId, focus);
      const oldQr = elStyle('qr-old-token', highlightedId, focus);
      const newQr = elStyle('qr-new-token', highlightedId, focus);
      const recipient = elStyle('qr-recipient-card', highlightedId, focus);
      const checker = elStyle('qr-checker-node', highlightedId, focus);
      body = `<rect width="960" height="540" fill="#FFFFFF" />
  <text x="36" y="40" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="qr.title">${escapeXml(rawTitle)}</text>
  <text x="924" y="40" text-anchor="end" fill="#0066FF" font-size="11.5" font-weight="700" data-i18n-key="qr.rule">${escapeXml(t('qr.rule', 'One User · One Campaign · One Voucher'))}</text>
  <g id="qr-sender-card" data-adinci-element="qr-sender-card" class="${sender.cls}" style="opacity:${sender.opacity};cursor:pointer">
    <rect x="36" y="96" width="236" height="236" rx="14" fill="#F8FAFC" stroke="${sender.stroke ?? '#CBD5E1'}" stroke-width="${sender.sw ?? 1.6}" />
    <g id="qr-old-token" data-adinci-element="qr-old-token" class="${oldQr.cls}" style="opacity:${oldQr.opacity};cursor:pointer">
      <rect x="56" y="186" width="196" height="124" rx="10" fill="#FFFFFF" stroke="${oldQr.stroke ?? (rotated ? '#FCA5A5' : '#0066FF')}" stroke-width="${oldQr.sw ?? 1.8}" />
      <text x="154" y="246" text-anchor="middle" fill="${rotated ? '#DC2626' : '#0A192F'}" font-size="11" font-weight="700">${rotated ? 'INVALIDATED' : 'ACTIVE QR'}</text>
    </g>
  </g>
  <g id="qr-eligibility-gate" data-adinci-element="qr-eligibility-gate" class="${gate.cls}" style="opacity:${gate.opacity};cursor:pointer">
    <rect x="344" y="96" width="260" height="236" rx="14" fill="${accepted ? '#EFF6FF' : '#FEF2F2'}" stroke="${gate.stroke ?? (accepted ? '#0066FF' : '#DC2626')}" stroke-width="${gate.sw ?? 2}" />
    <text x="364" y="148" fill="#0A192F" font-size="14.5" font-weight="700">${accepted ? '✓ TRANSFER APPROVED' : '✕ TRANSFER REJECTED'}</text>
    <text x="364" y="178" fill="#334155" font-size="12">Recipient: ${escapeXml(recipientHistory)}</text>
  </g>
  <g id="qr-recipient-card" data-adinci-element="qr-recipient-card" class="${recipient.cls}" style="opacity:${accepted ? recipient.opacity : 0.45};cursor:pointer">
    <rect x="680" y="96" width="244" height="236" rx="14" fill="#F8FAFC" stroke="${recipient.stroke ?? '#CBD5E1'}" stroke-width="${recipient.sw ?? 1.6}" />
    <g id="qr-new-token" data-adinci-element="qr-new-token" class="${newQr.cls}" style="opacity:${rotated ? newQr.opacity : 0.35};cursor:pointer">
      <rect x="700" y="186" width="204" height="124" rx="10" fill="#FFFFFF" stroke="${newQr.stroke ?? (rotated ? '#059669' : '#CBD5E1')}" stroke-width="${newQr.sw ?? 1.8}" />
      <text x="802" y="246" text-anchor="middle" fill="${rotated ? '#047857' : '#64748B'}" font-size="11" font-weight="700">${rotated ? 'ADN-ROT-01-9482' : 'NOT ISSUED'}</text>
    </g>
  </g>
  <g id="qr-checker-node" data-adinci-element="qr-checker-node" class="${checker.cls}" style="opacity:${checker.opacity};cursor:pointer">
    <rect x="36" y="376" width="888" height="132" rx="14" fill="${stage >= 3 && accepted ? '#ECFDF5' : '#F8FAFC'}" stroke="${checker.stroke ?? '#CBD5E1'}" stroke-width="${checker.sw ?? 1.6}" />
    <text x="60" y="434" fill="#0A192F" font-size="15" font-weight="700">${escapeXml(accepted ? (stage >= 3 ? '✓ Recipient QR Scanned & Redeemed Once' : 'Ready for In-Store Checker Verification') : t('qr.rejected', 'Transfer Rejected — Ineligible Recipient'))}</text>
  </g>`;
      break;
    }
    case 'pilot-merchant-redemption': {
      const completedAds = Number(params.completedAds ?? 6);
      const tndPerAd = Number(params.tndPerAd ?? 1.67);
      const totalTnd = Number((completedAds * tndPerAd).toFixed(2));
      const reinvestEnabled = params.reinvestEnabled !== false;
      const ads = elStyle('redeem-ads-stack', highlightedId, focus);
      const bucket = elStyle('redeem-merchant-bucket', highlightedId, focus);
      const other = elStyle('redeem-other-bucket', highlightedId, focus);
      const qr = elStyle('redeem-staff-qr', highlightedId, focus);
      const debit = elStyle('redeem-server-debit', highlightedId, focus);
      const reinvest = elStyle('redeem-reinvest-loop', highlightedId, focus);
      body = `<rect width="960" height="540" fill="#FFFFFF" />
  <text x="36" y="40" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="redeem.title">${escapeXml(rawTitle)}</text>
  <g id="redeem-ads-stack" data-adinci-element="redeem-ads-stack" class="${ads.cls}" style="opacity:${ads.opacity};cursor:pointer">
    <rect x="36" y="96" width="208" height="218" rx="14" fill="#F8FAFC" stroke="${ads.stroke ?? '#CBD5E1'}" stroke-width="${ads.sw ?? 1.6}" />
    <text x="54" y="150" fill="#0A192F" font-size="14" font-weight="700">${escapeXml(fmtNum(completedAds, locale))} Spring Coffee Ads</text>
  </g>
  <g id="redeem-merchant-bucket" data-adinci-element="redeem-merchant-bucket" class="${bucket.cls}" style="opacity:${bucket.opacity};cursor:pointer">
    <rect x="314" y="96" width="280" height="148" rx="14" fill="#EFF6FF" stroke="${bucket.stroke ?? '#0066FF'}" stroke-width="${bucket.sw ?? 2.2}" />
    <text x="334" y="164" fill="#0A192F" font-size="28" font-weight="800">TND ${escapeXml(fmtNum(totalTnd, locale, 2))}</text>
  </g>
  <g id="redeem-other-bucket" data-adinci-element="redeem-other-bucket" class="${other.cls}" style="opacity:${other.opacity};cursor:pointer">
    <rect x="314" y="258" width="280" height="72" rx="12" fill="#FEF2F2" stroke="${other.stroke ?? '#FCA5A5'}" stroke-width="${other.sw ?? 1.5}" />
    <text x="334" y="294" fill="#B91C1C" font-size="11" font-weight="700">✕ OTHER ADVERTISER REWARDS ISOLATED</text>
  </g>
  <g id="redeem-staff-qr" data-adinci-element="redeem-staff-qr" class="${qr.cls}" style="opacity:${qr.opacity};cursor:pointer">
    <rect x="664" y="96" width="260" height="148" rx="14" fill="#FFFFFF" stroke="${qr.stroke ?? '#059669'}" stroke-width="${qr.sw ?? 2}" />
    <text x="684" y="148" fill="#0A192F" font-size="14.5" font-weight="700">Short-Lived Purchase QR</text>
  </g>
  <g id="redeem-server-debit" data-adinci-element="redeem-server-debit" class="${debit.cls}" style="opacity:${debit.opacity};cursor:pointer">
    <rect x="664" y="258" width="260" height="72" rx="12" fill="#ECFDF5" stroke="${debit.stroke ?? '#059669'}" stroke-width="${debit.sw ?? 1.6}" />
    <text x="684" y="294" fill="#047857" font-size="11" font-weight="700">SINGLE SERVER-VERIFIED DEBIT</text>
  </g>
  <g id="redeem-reinvest-loop" data-adinci-element="redeem-reinvest-loop" class="${reinvest.cls}" style="opacity:${reinvest.opacity};cursor:pointer">
    <rect x="36" y="444" width="888" height="68" rx="12" fill="#F8FAFC" stroke="${reinvest.stroke ?? '#CBD5E1'}" stroke-width="${reinvest.sw ?? 1.5}" />
    <text x="58" y="482" fill="#0A192F" font-size="13" font-weight="700">${reinvestEnabled ? 'Optional Post-Settlement Reinvestment Enabled' : 'Standard Settlement Payout Path'}</text>
  </g>`;
      break;
    }
    case 'pilot-commerce-shopping': {
      const mode = String(params.fulfillmentMode ?? 'personal_shopper');
      const orderTnd = Number(params.orderTotalTnd ?? 45);
      const workerCap = Number(params.workerCapTnd ?? 50);
      const subApproved = params.substituteApproved !== false;
      const withinCap = orderTnd <= workerCap;
      const aziza = elStyle('comm-stop-aziza', highlightedId, focus);
      const felfoul = elStyle('comm-stop-felfoul', highlightedId, focus);
      const custom = elStyle('comm-stop-custom', highlightedId, focus);
      const cap = elStyle('comm-capacity-meter', highlightedId, focus);
      const sub = elStyle('comm-substitute-gate', highlightedId, focus);
      const check = elStyle('comm-checklist', highlightedId, focus);
      const deliv = elStyle('comm-delivery-track', highlightedId, focus);
      body = `<rect width="960" height="540" fill="#FFFFFF" />
  <text x="36" y="40" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="comm.title">${escapeXml(rawTitle)}</text>
  <text x="924" y="40" text-anchor="end" fill="#0066FF" font-size="11.5" font-weight="700">MODE: ${escapeXml(mode.toUpperCase())}</text>
  <g id="comm-stop-aziza" data-adinci-element="comm-stop-aziza" class="${aziza.cls}" style="opacity:${aziza.opacity};cursor:pointer">
    <rect x="36" y="82" width="258" height="126" rx="12" fill="#EFF6FF" stroke="${aziza.stroke ?? '#0066FF'}" stroke-width="${aziza.sw ?? 1.8}" />
    <text x="54" y="132" fill="#0A192F" font-size="15" font-weight="700" data-i18n-key="comm.store_a">${escapeXml(t('comm.store_a', 'Enterprise Branch (Aziza)'))}</text>
  </g>
  <g id="comm-stop-felfoul" data-adinci-element="comm-stop-felfoul" class="${felfoul.cls}" style="opacity:${felfoul.opacity};cursor:pointer">
    <rect x="348" y="82" width="262" height="126" rx="12" fill="#F8FAFC" stroke="${felfoul.stroke ?? '#CBD5E1'}" stroke-width="${felfoul.sw ?? 1.6}" />
    <text x="366" y="132" fill="#0A192F" font-size="15" font-weight="700" data-i18n-key="comm.store_b">${escapeXml(t('comm.store_b', 'Zone Store (Felfoul)'))}</text>
  </g>
  <g id="comm-stop-custom" data-adinci-element="comm-stop-custom" class="${custom.cls}" style="opacity:${custom.opacity};cursor:pointer">
    <rect x="664" y="82" width="260" height="126" rx="12" fill="#F8FAFC" stroke="${custom.stroke ?? '#CBD5E1'}" stroke-width="${custom.sw ?? 1.6}" />
    <text x="682" y="132" fill="#0A192F" font-size="15" font-weight="700" data-i18n-key="comm.store_c">${escapeXml(t('comm.store_c', 'Custom List (Unregistered Shop)'))}</text>
  </g>
  <g id="comm-checklist" data-adinci-element="comm-checklist" class="${check.cls}" style="opacity:${check.opacity};cursor:pointer">
    <rect x="36" y="234" width="300" height="170" rx="12" fill="#FFFFFF" stroke="${check.stroke ?? '#CBD5E1'}" stroke-width="${check.sw ?? 1.5}" />
    <text x="54" y="290" fill="#047857" font-size="12.5" font-weight="600">${subApproved ? '✓ Substitute Brand B — Approved' : '⏸ Out of Stock — Removed'}</text>
  </g>
  <g id="comm-substitute-gate" data-adinci-element="comm-substitute-gate" class="${sub.cls}" style="opacity:${sub.opacity};cursor:pointer">
    <rect x="356" y="234" width="274" height="170" rx="12" fill="${subApproved ? '#ECFDF5' : '#FFFBEB'}" stroke="${sub.stroke ?? (subApproved ? '#059669' : '#D97706')}" stroke-width="${sub.sw ?? 1.8}" />
    <text x="374" y="288" fill="#0A192F" font-size="14" font-weight="700">${subApproved ? 'Customer Approved Photo + Price' : 'Item Skipped — No Extra Charge'}</text>
  </g>
  <g id="comm-capacity-meter" data-adinci-element="comm-capacity-meter" class="${cap.cls}" style="opacity:${cap.opacity};cursor:pointer">
    <rect x="650" y="234" width="274" height="170" rx="12" fill="${withinCap ? '#FFFFFF' : '#FEF2F2'}" stroke="${cap.stroke ?? (withinCap ? '#CBD5E1' : '#DC2626')}" stroke-width="${cap.sw ?? 1.8}" />
    <text x="668" y="288" fill="#0A192F" font-size="14" font-weight="700">Order: TND ${escapeXml(fmtNum(orderTnd, locale))} / Cap: TND ${escapeXml(fmtNum(workerCap, locale))}</text>
  </g>
  <g id="comm-delivery-track" data-adinci-element="comm-delivery-track" class="${deliv.cls}" style="opacity:${deliv.opacity};cursor:pointer">
    <rect x="36" y="432" width="888" height="78" rx="12" fill="#0A192F" stroke="${deliv.stroke ?? '#0066FF'}" stroke-width="${deliv.sw ?? 1.8}" />
    <text x="58" y="476" fill="#FFFFFF" font-size="13" font-weight="600">CONSENTED DELIVERY TRACKING · TASK-SCOPED PRIVACY</text>
  </g>`;
      break;
    }
    case 'pilot-community-helper': {
      const detour = Number(params.detourMinutes ?? 10);
      const confirmedAid = Number(params.confirmedAidTnd ?? 1450);
      const pctAid = Math.min(100, Math.round((confirmedAid / 2000) * 100));
      const pin = elStyle('help-case-pin', highlightedId, focus);
      const shield = elStyle('help-privacy-shield', highlightedId, focus);
      const corridor = elStyle('help-route-corridor', highlightedId, focus);
      const car = elStyle('help-volunteer-car', highlightedId, focus);
      const clinic = elStyle('help-clinic-node', highlightedId, focus);
      const goals = elStyle('help-goals-panel', highlightedId, focus);
      body = `<rect width="960" height="540" fill="#FFFFFF" />
  <text x="36" y="40" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="help.title">${escapeXml(rawTitle)}</text>
  <rect x="36" y="72" width="524" height="352" rx="16" fill="#F8FAFC" stroke="#E2E8F0" />
  <g id="help-route-corridor" data-adinci-element="help-route-corridor" class="${corridor.cls}" style="opacity:${corridor.opacity};cursor:pointer">
    <path d="M 76 376 C 180 310, 290 250, 514 134" fill="none" stroke="${corridor.stroke ?? '#0066FF'}" stroke-width="3.5" class="adinci-dash-flow" />
    <rect x="64" y="92" width="218" height="34" rx="8" fill="#0A192F" />
    <text x="173" y="113" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="600">ROUTE DETOUR MATCH: +${escapeXml(detour)} MIN</text>
  </g>
  <g id="help-privacy-shield" data-adinci-element="help-privacy-shield" class="${shield.cls}" style="opacity:${shield.opacity};cursor:pointer">
    <circle cx="306" cy="252" r="66" fill="#059669" fill-opacity="0.1" stroke="${shield.stroke ?? '#059669'}" stroke-width="${shield.sw ?? 2}" stroke-dasharray="6 4" />
  </g>
  <g id="help-case-pin" data-adinci-element="help-case-pin" class="${pin.cls}" style="opacity:${pin.opacity};cursor:pointer">
    <circle cx="306" cy="252" r="22" fill="#059669" stroke="#FFFFFF" stroke-width="3" />
    <text x="306" y="257" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">AID</text>
  </g>
  <g id="help-volunteer-car" data-adinci-element="help-volunteer-car" class="${car.cls}" transform="${stage >= 2 ? 'translate(264, 272)' : 'translate(148, 336)'}" style="opacity:${car.opacity};cursor:pointer">
    <circle cx="0" cy="0" r="14" fill="#0066FF" stroke="#FFFFFF" stroke-width="2.5" />
  </g>
  <g id="help-clinic-node" data-adinci-element="help-clinic-node" class="${clinic.cls}" style="opacity:${clinic.opacity};cursor:pointer">
    <rect x="394" y="162" width="144" height="58" rx="10" fill="#FFFFFF" stroke="${clinic.stroke ?? '#0284C7'}" stroke-width="${clinic.sw ?? 1.8}" />
    <text x="410" y="198" fill="#0A192F" font-size="12" font-weight="700">Vet Clinic Accepted ✓</text>
  </g>
  <g id="help-goals-panel" data-adinci-element="help-goals-panel" class="${goals.cls}" style="opacity:${goals.opacity};cursor:pointer">
    <rect x="582" y="72" width="342" height="352" rx="16" fill="#FFFFFF" stroke="${goals.stroke ?? '#CBD5E1'}" stroke-width="${goals.sw ?? 1.8}" />
    <text x="604" y="126" fill="#0A192F" font-size="15" font-weight="700">Injured Animal Rescue Case</text>
    <text x="620" y="338" fill="#0066FF" font-size="13.5" font-weight="700">Confirmed: TND ${escapeXml(fmtNum(confirmedAid, locale))} / 2,000 (${pctAid}%)</text>
  </g>`;
      break;
    }
    case 'pilot-volunteering': {
      const tier = String(params.tierLevel ?? 'advanced');
      const initiatives = Number(params.localInitiatives ?? 1000);
      const survivalPct = Number(params.survivalRatePct ?? 88);
      const survivingTrees = Math.round((initiatives * 100 * survivalPct) / 100);
      const hub = elStyle('vol-national-hub', highlightedId, focus);
      const nodes = elStyle('vol-local-nodes', highlightedId, focus);
      const qr = elStyle('vol-qr-join', highlightedId, focus);
      const tree = elStyle('vol-mission-tree', highlightedId, focus);
      const res = elStyle('vol-resource-bars', highlightedId, focus);
      const surv = elStyle('vol-survival-check', highlightedId, focus);
      const pass = elStyle('vol-passport-card', highlightedId, focus);
      body = `<rect width="960" height="540" fill="#FFFFFF" />
  <text x="36" y="40" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="vol.title">${escapeXml(rawTitle)}</text>
  <g id="vol-national-hub" data-adinci-element="vol-national-hub" class="${hub.cls}" style="opacity:${hub.opacity};cursor:pointer">
    <rect x="36" y="72" width="440" height="122" rx="14" fill="#0A192F" stroke="${hub.stroke ?? '#0066FF'}" stroke-width="${hub.sw ?? 2}" />
    <text x="58" y="128" fill="#FFFFFF" font-size="17" font-weight="700">National Arbor Day · ${escapeXml(fmtNum(initiatives, locale))} Local Sites</text>
  </g>
  <g id="vol-local-nodes" data-adinci-element="vol-local-nodes" class="${nodes.cls}" style="opacity:${nodes.opacity};cursor:pointer">
    <rect x="36" y="214" width="440" height="164" rx="14" fill="#F8FAFC" stroke="${nodes.stroke ?? '#CBD5E1'}" stroke-width="${nodes.sw ?? 1.6}" />
    <text x="56" y="246" fill="#0066FF" font-size="11" font-weight="700">LOCAL AUTONOMOUS INITIATIVES</text>
  </g>
  <g id="vol-qr-join" data-adinci-element="vol-qr-join" class="${qr.cls}" style="opacity:${qr.opacity};cursor:pointer">
    <rect x="36" y="398" width="440" height="112" rx="14" fill="#EFF6FF" stroke="${qr.stroke ?? '#93C5FD'}" stroke-width="${qr.sw ?? 1.6}" />
    <text x="58" y="452" fill="#0A192F" font-size="14" font-weight="700">Public Share Page · Direct Link &amp; QR Card</text>
  </g>
  <g id="vol-mission-tree" data-adinci-element="vol-mission-tree" class="${tree.cls}" style="opacity:${tree.opacity};cursor:pointer">
    <rect x="500" y="72" width="424" height="146" rx="14" fill="#FFFFFF" stroke="${tree.stroke ?? '#CBD5E1'}" stroke-width="${tree.sw ?? 1.6}" />
    <text x="520" y="116" fill="#0A192F" font-size="14" font-weight="700">MISSION CONTROL · ${escapeXml(tier.toUpperCase())} MODE</text>
  </g>
  <g id="vol-resource-bars" data-adinci-element="vol-resource-bars" class="${res.cls}" style="opacity:${res.opacity};cursor:pointer">
    <rect x="500" y="236" width="424" height="128" rx="14" fill="#FFFFFF" stroke="${res.stroke ?? '#CBD5E1'}" stroke-width="${res.sw ?? 1.6}" />
    <text x="520" y="268" fill="#0284C7" font-size="11" font-weight="700">IN-KIND RESOURCES: PLEDGED VS. DELIVERED</text>
  </g>
  <g id="vol-survival-check" data-adinci-element="vol-survival-check" class="${surv.cls}" style="opacity:${surv.opacity};cursor:pointer">
    <rect x="500" y="382" width="206" height="128" rx="14" fill="#ECFDF5" stroke="${surv.stroke ?? '#059669'}" stroke-width="${surv.sw ?? 1.8}" />
    <text x="518" y="446" fill="#065F46" font-size="26" font-weight="800">${escapeXml(survivalPct)}%</text>
    <text x="518" y="472" fill="#047857" font-size="11" font-weight="600">${escapeXml(fmtNum(survivingTrees, locale))} Alive</text>
  </g>
  <g id="vol-passport-card" data-adinci-element="vol-passport-card" class="${pass.cls}" style="opacity:${pass.opacity};cursor:pointer">
    <rect x="718" y="382" width="206" height="128" rx="14" fill="#FFFFFF" stroke="${pass.stroke ?? '#0066FF'}" stroke-width="${pass.sw ?? 1.8}" />
    <text x="736" y="434" fill="#0A192F" font-size="13.5" font-weight="700">Volunteer Passport · Verified Hours</text>
  </g>`;
      break;
    }
    case 'pilot-charity-zones': {
      const budgetTnd = Number(params.charityBudgetTnd ?? 1000);
      const consumedPct = Number(params.consumedPct ?? 100);
      const payoutApproved = params.payoutPathApproved !== false;
      const charityTnd = Number(((budgetTnd * consumedPct) / 100).toFixed(0));
      const col1 = elStyle('char-col-commercial', highlightedId, focus);
      const col2 = elStyle('char-col-community', highlightedId, focus);
      const col3 = elStyle('char-col-charity', highlightedId, focus);
      const flow = elStyle('char-flow-diagram', highlightedId, focus);
      const zero = elStyle('char-zero-badges', highlightedId, focus);
      const meter = elStyle('char-100-meter', highlightedId, focus);
      const gate = elStyle('char-payout-gate', highlightedId, focus);
      body = `<rect width="960" height="540" fill="#FFFFFF" />
  <text x="36" y="40" fill="#0A192F" font-size="19" font-weight="700" data-i18n-key="char.title">${escapeXml(rawTitle)}</text>
  <g id="char-col-commercial" data-adinci-element="char-col-commercial" class="${col1.cls}" style="opacity:${col1.opacity};cursor:pointer">
    <rect x="36" y="68" width="282" height="156" rx="12" fill="#F8FAFC" stroke="${col1.stroke ?? '#CBD5E1'}" stroke-width="${col1.sw ?? 1.5}" />
    <text x="56" y="106" fill="#0A192F" font-size="14" font-weight="700">1. Commercial Zone</text>
  </g>
  <g id="char-col-community" data-adinci-element="char-col-community" class="${col2.cls}" style="opacity:${col2.opacity};cursor:pointer">
    <rect x="339" y="68" width="282" height="156" rx="12" fill="#F8FAFC" stroke="${col2.stroke ?? '#0284C7'}" stroke-width="${col2.sw ?? 1.5}" />
    <text x="359" y="106" fill="#0A192F" font-size="14" font-weight="700">2. Community Mode</text>
  </g>
  <g id="char-col-charity" data-adinci-element="char-col-charity" class="${col3.cls}" style="opacity:${col3.opacity};cursor:pointer">
    <rect x="642" y="68" width="282" height="156" rx="12" fill="#ECFDF5" stroke="${col3.stroke ?? '#059669'}" stroke-width="${col3.sw ?? 2.2}" />
    <text x="662" y="106" fill="#065F46" font-size="14" font-weight="700">3. Hexagonal Charity Zone</text>
  </g>
  <g id="char-flow-diagram" data-adinci-element="char-flow-diagram" class="${flow.cls}" style="opacity:${flow.opacity};cursor:pointer">
    <rect x="36" y="248" width="548" height="164" rx="14" fill="#FFFFFF" stroke="${flow.stroke ?? '#CBD5E1'}" stroke-width="${flow.sw ?? 1.6}" />
    <text x="72" y="346" fill="#0A192F" font-size="18" font-weight="700">TND ${escapeXml(fmtNum(budgetTnd, locale))} (${escapeXml(consumedPct)}%)</text>
    <g id="char-100-meter" data-adinci-element="char-100-meter" class="${meter.cls}" style="opacity:${meter.opacity};cursor:pointer">
      <rect x="330" y="294" width="234" height="96" rx="10" fill="#ECFDF5" stroke="${meter.stroke ?? '#059669'}" stroke-width="${meter.sw ?? 2}" />
      <text x="348" y="352" fill="#065F46" font-size="21" font-weight="800">TND ${escapeXml(fmtNum(charityTnd, locale))} eq.</text>
    </g>
  </g>
  <g id="char-zero-badges" data-adinci-element="char-zero-badges" class="${zero.cls}" style="opacity:${zero.opacity};cursor:pointer">
    <rect x="604" y="248" width="320" height="164" rx="14" fill="#F8FAFC" stroke="${zero.stroke ?? '#CBD5E1'}" stroke-width="${zero.sw ?? 1.6}" />
    <text x="624" y="320" fill="#0A192F" font-size="12.5" font-weight="700" data-i18n-key="char.zero_user">${escapeXml(t('char.zero_user', '0% Personal Cash Reward'))}</text>
    <text x="624" y="366" fill="#0066FF" font-size="12.5" font-weight="700" data-i18n-key="char.zero_fee">${escapeXml(t('char.zero_fee', '0% ADINCI Commission Waived'))}</text>
  </g>
  <g id="char-payout-gate" data-adinci-element="char-payout-gate" class="${gate.cls}" style="opacity:${gate.opacity};cursor:pointer">
    <rect x="36" y="436" width="888" height="74" rx="12" fill="${payoutApproved ? '#ECFDF5' : '#FEF2F2'}" stroke="${gate.stroke ?? (payoutApproved ? '#059669' : '#DC2626')}" stroke-width="${gate.sw ?? 1.8}" />
    <text x="58" y="476" fill="${payoutApproved ? '#047857' : '#B91C1C'}" font-size="12" font-weight="700">${payoutApproved ? '✓ LAWFUL COUNTRY PAYOUT GATE READY' : '✕ PAYOUT GATE LOCKED — NO WITHDRAWABLE ACCUMULATION'}</text>
  </g>`;
      break;
    }
    default: {
      const elements = asset.controllableElements ?? [];
      const cards = elements.slice(0, 6).map((el, idx) => {
        const x = 64 + (idx % 3) * 296;
        const y = 178 + Math.floor(idx / 3) * 140;
        const st = elStyle(el.id, highlightedId, focus);
        return `<g id="${escapeXml(el.id)}" data-adinci-element="${escapeXml(el.id)}" class="${st.cls}" style="opacity:${st.opacity};cursor:pointer"><rect x="${x}" y="${y}" width="268" height="112" rx="12" fill="#FFFFFF" stroke="${st.stroke ?? '#CBD5E1'}" stroke-width="${st.sw ?? 1.5}" /><text x="${x + 18}" y="${y + 58}" fill="#0A192F" font-size="14" font-weight="700">${escapeXml(el.label)}</text></g>`;
      }).join('');
      body = `<rect width="960" height="540" fill="#F8FAFC" /><text x="64" y="102" fill="#0A192F" font-size="24" font-weight="700">${escapeXml(rawTitle)}</text>${cards}`;
      break;
    }
  }

  return sanitizePortableSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="${escapeXml(rawTitle)}" data-asset-id="${escapeXml(asset.id)}" data-template="${escapeXml(asset.templateId)}" data-stage="${stage}" data-locale="${escapeXml(locale)}">${body}</svg>`);
}
