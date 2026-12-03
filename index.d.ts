export {
  AdinciVisualController,
  validateCommandInput,
  validateCommandResponse,
  type AmbassadorCommandName,
  type AmbassadorCommandResponse,
  type AmbassadorControllerState,
} from './controller/adinci-visual-controller.js';

export declare function renderPortableSceneSvg(
  asset: Record<string, unknown>,
  state: {
    stage: number;
    highlightedElementId: string | null;
    params: Record<string, number | string | boolean>;
    language: string;
  },
  translationsByLocale?: Record<string, Record<string, string>>
): string;

export declare function sanitizePortableSvg(rawSvg: string): string;

export declare function mountAdinciVisualStage(
  container: HTMLElement,
  controller: unknown
): { destroy(): void };

export declare function createAmbassadorLibrary(baseUrl?: string): Promise<{
  manifest: Record<string, unknown>;
  translations: Record<string, Record<string, string>>;
  controller: import('./controller/adinci-visual-controller.js').AdinciVisualController;
}>;
