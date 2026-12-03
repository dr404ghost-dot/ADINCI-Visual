/**
 * ADINCI Ambassador Portable Visual Controller v2.0.0
 * Zero-dependency ES module runtime supporting all 10 standardized Gemini Live commands
 * with strict parameter validation, validated response schemas, governance enforcement,
 * and zero runtime AI API calls.
 */

const VALID_COMMANDS = [
  'search_visual',
  'show_visual',
  'highlight_element',
  'animate_step',
  'play_animation',
  'pause_animation',
  'update_values',
  'change_language',
  'reset_visual',
  'clear_visual',
];

const RTL_LOCALES = new Set(['ar']);

const LOCALE_NATIVE_NAMES = {
  en: 'English',
  ar: 'العربية',
  fr: 'Français',
  it: 'Italiano',
  zh: '中文',
  ru: 'Русский',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
  ja: '日本語',
  ko: '한국어',
  tr: 'Türkçe',
  hi: 'हिन्दी',
  id: 'Bahasa Indonesia',
};

export function validateCommandInput(command, args = {}) {
  if (!VALID_COMMANDS.includes(command)) {
    return { valid: false, errors: [`Unknown command "${command}".`] };
  }
  if (args === null || typeof args !== 'object' || Array.isArray(args)) {
    return { valid: false, errors: ['Command arguments must be a JSON object.'] };
  }

  const errors = [];
  switch (command) {
    case 'search_visual':
      if (typeof args.query !== 'string' || args.query.trim().length === 0) {
        errors.push('Parameter "query" must be a non-empty string.');
      }
      if (args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 1 || args.limit > 10)) {
        errors.push('Parameter "limit" must be an integer between 1 and 10.');
      }
      if (args.sector !== undefined && typeof args.sector !== 'string') {
        errors.push('Parameter "sector" must be a string.');
      }
      if (args.ecosystem !== undefined && typeof args.ecosystem !== 'string') {
        errors.push('Parameter "ecosystem" must be a string.');
      }
      break;

    case 'show_visual':
      if (typeof args.assetId !== 'string' || args.assetId.trim().length === 0) {
        errors.push('Parameter "assetId" must be a non-empty string.');
      }
      if (args.stageIndex !== undefined && (!Number.isInteger(args.stageIndex) || args.stageIndex < 0)) {
        errors.push('Parameter "stageIndex" must be a non-negative integer.');
      }
      if (args.language !== undefined && typeof args.language !== 'string') {
        errors.push('Parameter "language" must be a string locale code.');
      }
      break;

    case 'highlight_element':
      if (args.elementId === undefined) {
        errors.push('Missing required parameter "elementId" (string or null).');
      } else if (args.elementId !== null && typeof args.elementId !== 'string') {
        errors.push('Parameter "elementId" must be a string or null.');
      }
      break;

    case 'animate_step':
      if (typeof args.stageIndex !== 'number' || !Number.isInteger(args.stageIndex) || args.stageIndex < 0) {
        errors.push('Parameter "stageIndex" must be a non-negative integer.');
      }
      break;

    case 'play_animation':
      if (args.loop !== undefined && typeof args.loop !== 'boolean') {
        errors.push('Parameter "loop" must be a boolean.');
      }
      if (
        args.speedMultiplier !== undefined &&
        (typeof args.speedMultiplier !== 'number' ||
          !Number.isFinite(args.speedMultiplier) ||
          args.speedMultiplier < 0.25 ||
          args.speedMultiplier > 4)
      ) {
        errors.push('Parameter "speedMultiplier" must be a number between 0.25 and 4.0.');
      }
      break;

    case 'update_values':
      if (
        !args.values ||
        typeof args.values !== 'object' ||
        Array.isArray(args.values) ||
        Object.keys(args.values).length === 0
      ) {
        errors.push('Parameter "values" must be a non-empty object.');
      }
      break;

    case 'change_language':
      if (typeof args.language !== 'string' || args.language.trim().length === 0) {
        errors.push('Parameter "language" must be a supported ISO locale string.');
      }
      break;

    case 'pause_animation':
    case 'reset_visual':
    case 'clear_visual':
      break;
  }

  return { valid: errors.length === 0, errors };
}

export function validateCommandResponse(response) {
  const errors = [];
  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    return { valid: false, errors: ['Response must be a JSON object.'] };
  }
  if (typeof response.ok !== 'boolean') errors.push('Response.ok must be a boolean.');
  if (!VALID_COMMANDS.includes(response.command)) errors.push('Response.command is invalid.');
  if (typeof response.code !== 'string' || !response.code) errors.push('Response.code must be non-empty.');
  if (typeof response.message !== 'string' || !response.message) errors.push('Response.message must be non-empty.');
  if (typeof response.timestamp !== 'string' || Number.isNaN(Date.parse(response.timestamp))) {
    errors.push('Response.timestamp must be a valid ISO-8601 timestamp.');
  }
  if (!response.data || typeof response.data !== 'object' || Array.isArray(response.data)) {
    errors.push('Response.data must be an object.');
  }
  if (!response.state || typeof response.state !== 'object' || Array.isArray(response.state)) {
    errors.push('Response.state must be an object.');
  } else {
    if (!(response.state.activeAssetId === null || typeof response.state.activeAssetId === 'string')) {
      errors.push('Response.state.activeAssetId must be string | null.');
    }
    if (typeof response.state.currentStage !== 'number' || !Number.isInteger(response.state.currentStage)) {
      errors.push('Response.state.currentStage must be an integer.');
    }
    if (typeof response.state.isPlaying !== 'boolean') {
      errors.push('Response.state.isPlaying must be boolean.');
    }
    if (response.state.dir !== 'ltr' && response.state.dir !== 'rtl') {
      errors.push('Response.state.dir must be "ltr" or "rtl".');
    }
  }
  return { valid: errors.length === 0, errors };
}

export class AdinciVisualController {
  constructor(manifest, translationsByLocale = {}) {
    if (!manifest || !Array.isArray(manifest.assets)) {
      throw new Error('AdinciVisualController requires a valid ADINCI manifest.json object.');
    }
    this.manifest = manifest;
    this.translations = translationsByLocale || {};
    this.listeners = new Set();
    this.playTimer = null;
    this.playOptions = { loop: false, speedMultiplier: 1 };
    this.restrictedIndex = new Map();
    for (const item of manifest.governancePolicy?.restrictedAssetIds || []) {
      if (item && item.id) this.restrictedIndex.set(item.id, item);
    }
    this.state = {
      activeAssetId: null,
      highlightedElementId: null,
      currentStage: 0,
      totalStages: 0,
      isPlaying: false,
      language: 'en',
      dir: 'ltr',
      parameterValues: {},
    };
  }

  getState() {
    return {
      ...this.state,
      parameterValues: { ...this.state.parameterValues },
    };
  }

  getActiveAsset() {
    if (!this.state.activeAssetId) return null;
    return this.manifest.assets.find((a) => a.id === this.state.activeAssetId) || null;
  }

  getSupportedLanguages() {
    return Array.isArray(this.manifest.supportedLanguages)
      ? [...this.manifest.supportedLanguages]
      : ['en'];
  }

  translate(key, fallback = '') {
    const loc = this.state.language || 'en';
    return (
      this.translations?.[loc]?.[key] ||
      this.translations?.en?.[key] ||
      fallback
    );
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit(lastResult = null) {
    const snapshot = this.getState();
    for (const listener of this.listeners) {
      listener(snapshot, lastResult);
    }
  }

  applyRemoteState(nextState) {
    if (!nextState || typeof nextState !== 'object') return;
    this.stopTimer();
    const asset = nextState.activeAssetId
      ? this.manifest.assets.find((a) => a.id === nextState.activeAssetId)
      : null;
    const lang = this.getSupportedLanguages().includes(nextState.language)
      ? nextState.language
      : this.state.language;
    this.state = {
      activeAssetId: asset ? asset.id : null,
      highlightedElementId: nextState.highlightedElementId ?? null,
      currentStage: asset
        ? Math.max(0, Math.min(asset.stages.length - 1, Number(nextState.currentStage) || 0))
        : 0,
      totalStages: asset ? asset.stages.length : 0,
      isPlaying: Boolean(nextState.isPlaying && asset),
      language: lang,
      dir: RTL_LOCALES.has(lang) ? 'rtl' : 'ltr',
      parameterValues: { ...(nextState.parameterValues || {}) },
    };
    this.emit(null);
  }

  stopTimer() {
    if (this.playTimer !== null) {
      clearTimeout(this.playTimer);
      this.playTimer = null;
    }
  }

  destroy() {
    this.stopTimer();
    this.listeners.clear();
  }

  scheduleNextStage() {
    this.stopTimer();
    if (!this.state.isPlaying) return;
    const asset = this.getActiveAsset();
    if (!asset || !asset.stages || asset.stages.length <= 1) {
      this.state = { ...this.state, isPlaying: false };
      return;
    }
    const stageObj = asset.stages[this.state.currentStage];
    const baseMs = Math.min(4500, Math.max(1200, Number(stageObj?.durationMs) || 2800));
    const delayMs = Math.max(200, Math.round(baseMs / (this.playOptions.speedMultiplier || 1)));
    this.playTimer = setTimeout(() => {
      if (!this.state.isPlaying) return;
      const curAsset = this.getActiveAsset();
      if (!curAsset) return;
      const nextIdx = this.state.currentStage + 1;
      if (nextIdx >= curAsset.stages.length) {
        if (this.playOptions.loop) {
          this.dispatch({ command: 'animate_step', stageIndex: 0 });
          this.scheduleNextStage();
        } else {
          this.dispatch({ command: 'pause_animation' });
        }
        return;
      }
      this.dispatch({ command: 'animate_step', stageIndex: nextIdx });
      if (this.state.isPlaying) this.scheduleNextStage();
    }, delayMs);
  }

  getDefaultParams(asset) {
    const map = {};
    for (const p of asset?.parameters || []) {
      map[p.key] = p.value;
    }
    return map;
  }

  makeResponse(ok, command, code, message, data = {}) {
    const response = {
      ok,
      command,
      code,
      message,
      timestamp: new Date().toISOString(),
      data,
      state: this.getState(),
    };
    const check = validateCommandResponse(response);
    if (!check.valid) {
      throw new Error(`Internal response schema violation: ${check.errors.join('; ')}`);
    }
    return response;
  }

  searchAssets(query, options = {}) {
    const rawQ = String(query || '').trim().toLowerCase();
    const tokens = rawQ.split(/[^a-z0-9\u0600-\u06FF]+/i).filter((tok) => tok.length >= 2);
    const sectorFilter = options.sector ? String(options.sector).toLowerCase() : null;
    const ecosystemFilter = options.ecosystem ? String(options.ecosystem).toLowerCase() : null;
    const limit = Math.min(10, Math.max(1, Number(options.limit) || 5));

    const scored = [];
    for (const asset of this.manifest.assets) {
      if (sectorFilter && !String(asset.sector || '').toLowerCase().includes(sectorFilter)) continue;
      if (ecosystemFilter && String(asset.ecosystem || '').toLowerCase() !== ecosystemFilter) continue;

      const idLow = String(asset.id || '').toLowerCase();
      const titleLow = String(asset.title || '').toLowerCase();
      const keywordsLow = (asset.semanticKeywords || []).map((k) => String(k).toLowerCase());
      const questionsLow = (asset.investorQuestions || []).join(' ').toLowerCase();
      const bodyLow = [asset.sector, asset.feature, asset.subFeature, asset.description]
        .join(' ')
        .toLowerCase();

      let score = 0;
      const matchedTerms = new Set();

      if (idLow === rawQ) {
        score += 100;
        matchedTerms.add(asset.id);
      }
      if (titleLow.includes(rawQ)) {
        score += 45;
        matchedTerms.add(rawQ);
      }
      if (keywordsLow.some((k) => k === rawQ || k.includes(rawQ))) {
        score += 35;
        matchedTerms.add(rawQ);
      }

      for (const tok of tokens) {
        let hit = false;
        if (idLow.includes(tok)) {
          score += 20;
          hit = true;
        }
        if (titleLow.includes(tok)) {
          score += 14;
          hit = true;
        }
        if (keywordsLow.some((k) => k.includes(tok))) {
          score += 12;
          hit = true;
        }
        if (questionsLow.includes(tok)) {
          score += 9;
          hit = true;
        }
        if (bodyLow.includes(tok)) {
          score += 5;
          hit = true;
        }
        if (hit) matchedTerms.add(tok);
      }

      if (score > 0) {
        scored.push({
          assetId: asset.id,
          title: this.translate(asset.titleKey, asset.title),
          sector: asset.sector,
          ecosystem: asset.ecosystem,
          score,
          matchedTerms: Array.from(matchedTerms),
          voiceGuidance: asset.voiceGuidance,
          stageCount: asset.stages?.length || 0,
          controllableElementIds: asset.controllableElementIds || [],
          parameterKeys: (asset.parameters || []).map((p) => p.key),
        });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit);
  }

  /**
   * Direct Gemini Live FunctionCall adapter:
   * controller.invokeTool(functionCall.name, functionCall.args)
   */
  invokeTool(name, args = {}) {
    return this.dispatch({ command: name, ...(args || {}) });
  }

  dispatch(cmd) {
    if (!cmd || typeof cmd !== 'object' || typeof cmd.command !== 'string') {
      return this.makeResponse(false, 'search_visual', 'VALIDATION_ERROR', 'Command object must contain a valid "command" field.', {
        errors: ['Missing or invalid command field.'],
      });
    }

    const command = cmd.command;
    const args = { ...cmd };
    delete args.command;

    const validation = validateCommandInput(command, args);
    if (!validation.valid) {
      const safeCommand = VALID_COMMANDS.includes(command) ? command : 'search_visual';
      return this.makeResponse(false, safeCommand, 'VALIDATION_ERROR', validation.errors.join(' '), {
        errors: validation.errors,
      });
    }

    const activeAsset = this.getActiveAsset();

    switch (command) {
      case 'search_visual': {
        const matches = this.searchAssets(args.query, {
          sector: args.sector,
          ecosystem: args.ecosystem,
          limit: args.limit,
        });
        const res = this.makeResponse(
          true,
          'search_visual',
          'OK',
          matches.length > 0
            ? `Found ${matches.length} approved visual(s) for "${args.query}". Top match: ${matches[0].assetId}.`
            : `No approved public visual matched "${args.query}".`,
          {
            query: args.query,
            totalMatches: matches.length,
            matches,
          }
        );
        this.emit(res);
        return res;
      }

      case 'show_visual': {
        const target = this.manifest.assets.find((a) => a.id === args.assetId);
        if (!target) {
          const restricted = this.restrictedIndex.get(args.assetId);
          if (restricted) {
            const res = this.makeResponse(
              false,
              'show_visual',
              'ASSET_RESTRICTED',
              `Asset "${args.assetId}" is withheld from the public Ambassador library (${restricted.visibility} / ${restricted.implementationStatus}).`,
              { assetId: args.assetId, restriction: restricted }
            );
            this.emit(res);
            return res;
          }
          const res = this.makeResponse(
            false,
            'show_visual',
            'ASSET_NOT_FOUND',
            `Approved visual "${args.assetId}" was not found in manifest.json.`,
            { assetId: args.assetId }
          );
          this.emit(res);
          return res;
        }

        this.stopTimer();
        let nextLanguage = this.state.language;
        if (args.language !== undefined) {
          if (!this.getSupportedLanguages().includes(args.language)) {
            const res = this.makeResponse(
              false,
              'show_visual',
              'UNSUPPORTED_LOCALE',
              `Unsupported language "${args.language}".`,
              { supportedLanguages: this.getSupportedLanguages() }
            );
            this.emit(res);
            return res;
          }
          nextLanguage = args.language;
        }

        const requestedStage = args.stageIndex ?? 0;
        if (requestedStage >= target.stages.length) {
          const res = this.makeResponse(
            false,
            'show_visual',
            'INVALID_STAGE',
            `Stage index ${requestedStage} out of bounds for ${target.id} (0..${target.stages.length - 1}).`,
            { maxStageIndex: target.stages.length - 1 }
          );
          this.emit(res);
          return res;
        }

        this.state = {
          activeAssetId: target.id,
          highlightedElementId: null,
          currentStage: requestedStage,
          totalStages: target.stages.length,
          isPlaying: false,
          language: nextLanguage,
          dir: RTL_LOCALES.has(nextLanguage) ? 'rtl' : 'ltr',
          parameterValues: this.getDefaultParams(target),
        };

        const res = this.makeResponse(
          true,
          'show_visual',
          'OK',
          `Displayed ${target.id} (${this.translate(target.titleKey, target.title)}).`,
          {
            assetId: target.id,
            title: this.translate(target.titleKey, target.title),
            sourceDocumentSection: target.sourceDocumentSection,
            voiceGuidance: target.voiceGuidance,
            stages: target.stages,
            controllableElementIds: target.controllableElementIds,
            parameters: target.parameters,
            containsHypotheticalData: target.containsHypotheticalData,
          }
        );
        this.emit(res);
        return res;
      }

      case 'highlight_element': {
        if (!activeAsset) {
          const res = this.makeResponse(
            false,
            'highlight_element',
            'NO_ACTIVE_VISUAL',
            'No active visual on stage. Call show_visual first.',
            {}
          );
          this.emit(res);
          return res;
        }
        if (args.elementId === null || args.elementId === '') {
          this.state = { ...this.state, highlightedElementId: null };
          const res = this.makeResponse(true, 'highlight_element', 'OK', 'Cleared element spotlight.', {
            activeAssetId: activeAsset.id,
            highlightedElementId: null,
            elementLabel: null,
          });
          this.emit(res);
          return res;
        }
        const el = (activeAsset.controllableElements || []).find((e) => e.id === args.elementId);
        const validIds = activeAsset.controllableElementIds || [];
        if (!el && !validIds.includes(args.elementId)) {
          const res = this.makeResponse(
            false,
            'highlight_element',
            'ELEMENT_NOT_FOUND',
            `Element "#${args.elementId}" does not exist in ${activeAsset.id}.`,
            { activeAssetId: activeAsset.id, validElementIds: validIds }
          );
          this.emit(res);
          return res;
        }
        this.state = { ...this.state, highlightedElementId: args.elementId };
        const res = this.makeResponse(
          true,
          'highlight_element',
          'OK',
          `Highlighted #${args.elementId} (${el?.label || args.elementId}).`,
          {
            activeAssetId: activeAsset.id,
            highlightedElementId: args.elementId,
            elementLabel: el?.label || args.elementId,
          }
        );
        this.emit(res);
        return res;
      }

      case 'animate_step': {
        if (!activeAsset) {
          const res = this.makeResponse(
            false,
            'animate_step',
            'NO_ACTIVE_VISUAL',
            'No active visual on stage. Call show_visual first.',
            {}
          );
          this.emit(res);
          return res;
        }
        if (args.stageIndex < 0 || args.stageIndex >= activeAsset.stages.length) {
          const res = this.makeResponse(
            false,
            'animate_step',
            'INVALID_STAGE',
            `Stage index ${args.stageIndex} out of bounds for ${activeAsset.id} (0..${activeAsset.stages.length - 1}).`,
            { activeAssetId: activeAsset.id, maxStageIndex: activeAsset.stages.length - 1 }
          );
          this.emit(res);
          return res;
        }
        const stage = activeAsset.stages[args.stageIndex];
        const firstFocus = stage.focusElementIds?.[0] ?? null;
        this.state = {
          ...this.state,
          currentStage: args.stageIndex,
          highlightedElementId: firstFocus,
        };
        const res = this.makeResponse(
          true,
          'animate_step',
          'OK',
          `Advanced ${activeAsset.id} to Stage ${args.stageIndex + 1}/${activeAsset.stages.length}: ${stage.fallbackLabel}.`,
          {
            stageIndex: args.stageIndex,
            totalStages: activeAsset.stages.length,
            stageId: stage.id,
            label: this.translate(stage.labelKey, stage.fallbackLabel),
            description: stage.fallbackDescription,
            focusElementIds: stage.focusElementIds,
            durationMs: stage.durationMs,
          }
        );
        this.emit(res);
        return res;
      }

      case 'play_animation': {
        if (!activeAsset) {
          const res = this.makeResponse(
            false,
            'play_animation',
            'NO_ACTIVE_VISUAL',
            'No active visual on stage. Call show_visual first.',
            {}
          );
          this.emit(res);
          return res;
        }
        this.playOptions = {
          loop: Boolean(args.loop),
          speedMultiplier: args.speedMultiplier ?? 1,
        };
        this.state = { ...this.state, isPlaying: true };
        this.scheduleNextStage();
        const res = this.makeResponse(
          true,
          'play_animation',
          'OK',
          `Started stage animation playback for ${activeAsset.id} (speed ${this.playOptions.speedMultiplier}x).`,
          {
            isPlaying: true,
            currentStage: this.state.currentStage,
            totalStages: activeAsset.stages.length,
            loop: this.playOptions.loop,
            speedMultiplier: this.playOptions.speedMultiplier,
          }
        );
        this.emit(res);
        return res;
      }

      case 'pause_animation': {
        this.stopTimer();
        this.state = { ...this.state, isPlaying: false };
        const res = this.makeResponse(true, 'pause_animation', 'OK', 'Paused animation playback.', {
          isPlaying: false,
          currentStage: this.state.currentStage,
        });
        this.emit(res);
        return res;
      }

      case 'update_values': {
        if (!activeAsset) {
          const res = this.makeResponse(
            false,
            'update_values',
            'NO_ACTIVE_VISUAL',
            'No active visual on stage. Call show_visual first.',
            {}
          );
          this.emit(res);
          return res;
        }

        const nextParams = { ...this.state.parameterValues };
        const appliedValues = {};
        const rejectedKeys = {};

        for (const [key, rawVal] of Object.entries(args.values)) {
          const schema = (activeAsset.parameters || []).find((p) => p.key === key);
          if (!schema) {
            rejectedKeys[key] = 'Unknown parameter key for active visual.';
            continue;
          }
          if (schema.type === 'number') {
            const num = Number(rawVal);
            if (!Number.isFinite(num)) {
              rejectedKeys[key] = 'Expected finite number.';
              continue;
            }
            const clamped = Math.min(schema.max ?? num, Math.max(schema.min ?? num, num));
            nextParams[key] = clamped;
            appliedValues[key] = clamped;
          } else if (schema.type === 'boolean') {
            if (typeof rawVal !== 'boolean') {
              rejectedKeys[key] = 'Expected boolean.';
              continue;
            }
            nextParams[key] = rawVal;
            appliedValues[key] = rawVal;
          } else if (schema.type === 'select') {
            const strVal = String(rawVal);
            const allowed = (schema.options || []).some((o) => o.value === strVal);
            if (!allowed) {
              rejectedKeys[key] = `Value "${strVal}" not in allowed options.`;
              continue;
            }
            nextParams[key] = strVal;
            appliedValues[key] = strVal;
          }
        }

        if (Object.keys(appliedValues).length === 0) {
          const res = this.makeResponse(
            false,
            'update_values',
            'INVALID_PARAMETERS',
            'No valid parameters matched the active visual schema.',
            { appliedValues, rejectedKeys, parameterValues: this.state.parameterValues }
          );
          this.emit(res);
          return res;
        }

        this.state = { ...this.state, parameterValues: nextParams };
        const res = this.makeResponse(
          true,
          'update_values',
          'OK',
          `Updated ${Object.keys(appliedValues).length} parameter(s) live on ${activeAsset.id}.`,
          { appliedValues, rejectedKeys, parameterValues: { ...nextParams } }
        );
        this.emit(res);
        return res;
      }

      case 'change_language': {
        if (!this.getSupportedLanguages().includes(args.language)) {
          const res = this.makeResponse(
            false,
            'change_language',
            'UNSUPPORTED_LOCALE',
            `Unsupported locale "${args.language}". Supported: ${this.getSupportedLanguages().join(', ')}.`,
            { supportedLanguages: this.getSupportedLanguages() }
          );
          this.emit(res);
          return res;
        }
        const dir = RTL_LOCALES.has(args.language) ? 'rtl' : 'ltr';
        this.state = { ...this.state, language: args.language, dir };
        const activeTitle = activeAsset ? this.translate(activeAsset.titleKey, activeAsset.title) : null;
        const res = this.makeResponse(
          true,
          'change_language',
          'OK',
          `Switched visual language to ${args.language.toUpperCase()} (${dir.toUpperCase()}).`,
          {
            language: args.language,
            dir,
            nativeName: LOCALE_NATIVE_NAMES[args.language] || args.language,
            activeTitle,
          }
        );
        this.emit(res);
        return res;
      }

      case 'reset_visual': {
        if (!activeAsset) {
          const res = this.makeResponse(
            false,
            'reset_visual',
            'NO_ACTIVE_VISUAL',
            'No active visual on stage to reset.',
            {}
          );
          this.emit(res);
          return res;
        }
        this.stopTimer();
        const defaults = this.getDefaultParams(activeAsset);
        this.state = {
          ...this.state,
          highlightedElementId: null,
          currentStage: 0,
          isPlaying: false,
          parameterValues: defaults,
        };
        const res = this.makeResponse(
          true,
          'reset_visual',
          'OK',
          `Reset ${activeAsset.id} to Stage 1 and default parameters.`,
          { activeAssetId: activeAsset.id, resetStage: 0, parameterValues: defaults }
        );
        this.emit(res);
        return res;
      }

      case 'clear_visual': {
        this.stopTimer();
        const previousAssetId = this.state.activeAssetId;
        this.state = {
          ...this.state,
          activeAssetId: null,
          highlightedElementId: null,
          currentStage: 0,
          totalStages: 0,
          isPlaying: false,
          parameterValues: {},
        };
        const res = this.makeResponse(true, 'clear_visual', 'OK', 'Cleared visual canvas.', {
          previousAssetId,
          cleared: true,
        });
        this.emit(res);
        return res;
      }
    }
  }
}
