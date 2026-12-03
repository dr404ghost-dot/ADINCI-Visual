/**
 * ADINCI Visual Library — Standalone Entry Point v2.0.0
 * Works in any browser or Node ESM runtime without ADINCI Visual Studio or AI API calls.
 */
import {
  AdinciVisualController,
  validateCommandInput,
  validateCommandResponse,
} from './controller/adinci-visual-controller.js';
import { renderPortableSceneSvg, sanitizePortableSvg } from './components/scene-renderers.js';
import { mountAdinciVisualStage } from './components/adinci-visual-stage.js';

export {
  AdinciVisualController,
  validateCommandInput,
  validateCommandResponse,
  renderPortableSceneSvg,
  sanitizePortableSvg,
  mountAdinciVisualStage,
};

/**
 * Loads manifest.json and all 14 translation dictionaries from a base URL (browser)
 * and returns a ready-to-use AdinciVisualController with zero AI dependencies.
 */
export async function createAmbassadorLibrary(baseUrl = '.') {
  const cleanBase = String(baseUrl || '.').replace(/\/+$/, '');
  const manifestRes = await fetch(`${cleanBase}/manifest.json`);
  if (!manifestRes.ok) {
    throw new Error(`Failed to load ADINCI manifest.json (${manifestRes.status})`);
  }
  const manifest = await manifestRes.json();

  const indexRes = await fetch(`${cleanBase}/translations/index.json`);
  const localeIndex = indexRes.ok ? await indexRes.json() : { locales: [{ code: 'en' }] };

  const translations = {};
  await Promise.all(
    (localeIndex.locales || []).map(async (loc) => {
      const res = await fetch(`${cleanBase}/translations/${loc.code}.json`);
      if (res.ok) {
        const json = await res.json();
        translations[loc.code] = json.dictionary || {};
      }
    })
  );

  const controller = new AdinciVisualController(manifest, translations);
  return { manifest, translations, controller };
}
