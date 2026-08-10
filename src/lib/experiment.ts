export type ExperimentContext = {
  experiment_id: string;
  variation_id: string;
  config: Record<string, { value: unknown }>;
  is_control: boolean;
};

declare global {
  interface Window {
    universal_login_context?: {
      experiment?: ExperimentContext;
      [key: string]: unknown;
    };
  }
}

export function getExperiment(): ExperimentContext | undefined {
  return typeof window !== "undefined" ? window.universal_login_context?.experiment : undefined;
}

export function getExperimentConfigValue<T>(paramName: string, fallback: T): T {
  const value = getExperiment()?.config?.[paramName]?.value;
  return value === undefined ? fallback : (value as T);
}
