/**
 * ADINCI Portable Visual Stage Component v2.0.0
 * Zero-dependency Web Component (<adinci-visual-stage>) + mountAdinciVisualStage() helper.
 * Renders standalone approved ADINCI visuals with live SVG animations, RTL support,
 * clickable controllable element spotlighting, and zero AI API calls.
 */
import { renderPortableSceneSvg } from './scene-renderers.js';

export function mountAdinciVisualStage(container, controller) {
  if (!container || !controller) {
    throw new Error('mountAdinciVisualStage requires a DOM container and an AdinciVisualController instance.');
  }

  const root = document.createElement('div');
  root.className = 'adinci-stage-shell';
  root.setAttribute('data-testid', 'ambassador-visual-stage');
  container.replaceChildren(root);

  const render = (state) => {
    const asset = controller.getActiveAsset();
    root.setAttribute('dir', state.dir || 'ltr');
    root.setAttribute('data-locale', state.language || 'en');
    root.setAttribute('data-dir', state.dir || 'ltr');
    root.setAttribute('data-asset-id', state.activeAssetId || '');
    root.setAttribute('data-stage', String(state.currentStage ?? 0));
    root.setAttribute('data-playing', String(Boolean(state.isPlaying)));

    if (!asset) {
      root.replaceChildren();
      const empty = document.createElement('div');
      empty.className = 'adinci-stage-empty';
      empty.setAttribute('data-testid', 'ambassador-stage-empty');

      const kicker = document.createElement('div');
      kicker.className = 'adinci-stage-empty-kicker';
      kicker.textContent = 'ADINCI AMBASSADOR · STAGE IDLE';

      const heading = document.createElement('h3');
      heading.textContent = 'No Active Visual Displayed';

      const desc = document.createElement('p');
      desc.textContent =
        'Invoke search_visual and show_visual via Gemini Live function calling or the local controller to render an approved visual instantly.';

      empty.append(kicker, heading, desc);
      root.append(empty);
      return;
    }

    const localizedTitle = controller.translate(asset.titleKey, asset.title);
    const stageObj = asset.stages?.[state.currentStage] || null;
    const svgMarkup = renderPortableSceneSvg(
      asset,
      {
        stage: state.currentStage,
        highlightedElementId: state.highlightedElementId,
        params: state.parameterValues,
        language: state.language,
      },
      controller.translations
    );

    const header = document.createElement('div');
    header.className = 'adinci-stage-header';

    const leftMeta = document.createElement('div');
    leftMeta.style.display = 'flex';
    leftMeta.style.alignItems = 'center';
    leftMeta.style.gap = '8px';

    const idSpan = document.createElement('span');
    idSpan.className = 'adinci-stage-id';
    idSpan.textContent = asset.id;

    const titleSpan = document.createElement('span');
    titleSpan.className = 'adinci-stage-title';
    titleSpan.textContent = localizedTitle;

    leftMeta.append(idSpan, document.createTextNode('·'), titleSpan);

    const rightMeta = document.createElement('div');
    rightMeta.className = 'adinci-stage-meta';
    rightMeta.textContent = [
      `${String(state.language || 'en').toUpperCase()} (${String(state.dir || 'ltr').toUpperCase()})`,
      state.highlightedElementId ? `Focus: #${state.highlightedElementId}` : '',
      state.isPlaying ? 'PLAYING' : '',
    ]
      .filter(Boolean)
      .join(' · ');

    header.append(leftMeta, rightMeta);

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'adinci-stage-canvas';
    canvasWrap.setAttribute('dir', 'ltr');
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
    const svgEl = doc.documentElement;
    if (svgEl && svgEl.nodeName.toLowerCase() === 'svg') {
      const imported = document.importNode(svgEl, true);
      imported.addEventListener('click', (evt) => {
        const target = evt.target instanceof Element ? evt.target.closest('[data-adinci-element]') : null;
        if (!target) return;
        const elementId = target.getAttribute('data-adinci-element');
        if (!elementId) return;
        const cur = controller.getState().highlightedElementId;
        controller.dispatch({
          command: 'highlight_element',
          elementId: cur === elementId ? null : elementId,
        });
      });
      canvasWrap.append(imported);
    }

    root.replaceChildren(header, canvasWrap);

    if (stageObj) {
      const footer = document.createElement('div');
      footer.className = 'adinci-stage-footer';

      const stageLeft = document.createElement('div');
      const stageHeader = document.createElement('div');
      stageHeader.style.fontWeight = '700';
      const stageLabel = controller.translate(stageObj.labelKey, stageObj.fallbackLabel);
      stageHeader.textContent = `Stage ${state.currentStage + 1} / ${asset.stages.length} · ${stageLabel}`;

      const stageDesc = document.createElement('div');
      stageDesc.style.color = '#475569';
      stageDesc.style.marginTop = '2px';
      stageDesc.textContent = stageObj.fallbackDescription || '';

      stageLeft.append(stageHeader, stageDesc);

      const stageRight = document.createElement('div');
      stageRight.className = 'adinci-stage-meta';
      stageRight.textContent = `${asset.sourceDocumentSection || ''} · ${asset.publicVisibility || 'Public Approved'}`;

      footer.append(stageLeft, stageRight);
      root.append(footer);
    }
  };

  render(controller.getState());
  const unsubscribe = controller.subscribe((nextState) => render(nextState));

  return {
    destroy() {
      unsubscribe();
      container.replaceChildren();
    },
  };
}

if (typeof customElements !== 'undefined' && !customElements.get('adinci-visual-stage')) {
  class AdinciVisualStageElement extends HTMLElement {
    attachController(controller) {
      if (this._binding) this._binding.destroy();
      this._binding = mountAdinciVisualStage(this, controller);
    }
    disconnectedCallback() {
      if (this._binding) {
        this._binding.destroy();
        this._binding = null;
      }
    }
  }
  customElements.define('adinci-visual-stage', AdinciVisualStageElement);
}
