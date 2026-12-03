export type AmbassadorCommandName =
  | 'search_visual'
  | 'show_visual'
  | 'highlight_element'
  | 'animate_step'
  | 'play_animation'
  | 'pause_animation'
  | 'update_values'
  | 'change_language'
  | 'reset_visual'
  | 'clear_visual';

export interface AmbassadorControllerState {
  activeAssetId: string | null;
  highlightedElementId: string | null;
  currentStage: number;
  totalStages: number;
  isPlaying: boolean;
  language: string;
  dir: 'ltr' | 'rtl';
  parameterValues: Record<string, number | string | boolean>;
}

export interface AmbassadorCommandResponse<T = Record<string, unknown>> {
  ok: boolean;
  command: AmbassadorCommandName;
  code: string;
  message: string;
  timestamp: string;
  data: T;
  state: AmbassadorControllerState;
}

export declare function validateCommandInput(
  command: string,
  args?: Record<string, unknown>
): { valid: boolean; errors: string[] };

export declare function validateCommandResponse(
  response: unknown
): { valid: boolean; errors: string[] };

export declare class AdinciVisualController {
  constructor(
    manifest: Record<string, unknown>,
    translationsByLocale?: Record<string, Record<string, string>>
  );
  getState(): AmbassadorControllerState;
  getActiveAsset(): Record<string, unknown> | null;
  getSupportedLanguages(): string[];
  translate(key: string, fallback?: string): string;
  subscribe(
    listener: (state: AmbassadorControllerState, lastResult: AmbassadorCommandResponse | null) => void
  ): () => void;
  applyRemoteState(nextState: Partial<AmbassadorControllerState>): void;
  invokeTool(name: string, args?: Record<string, unknown>): AmbassadorCommandResponse;
  dispatch(cmd: { command: AmbassadorCommandName; [key: string]: unknown }): AmbassadorCommandResponse;
  destroy(): void;
}
