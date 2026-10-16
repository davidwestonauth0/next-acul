import React, { useState } from "react";
import { getExperiment } from "../../lib/experiment";

/**
 * Floating widget showing the Experiment Center variant assigned to the
 * current screen, read via lib/experiment.ts's getExperiment() — surfaces
 * what's already injected onto window.universal_login_context.experiment so
 * a tester doesn't have to open devtools to confirm which variant rendered.
 *
 * Hidden entirely unless VITE_SHOW_DEBUG_WIDGETS is unset or "true" — set to
 * "false" at build time for a clean demo/screenshot without pulling the
 * component out. Also renders nothing when no experiment is active for this
 * screen (no context_configuration opt-in, or no experiment running).
 */
const SHOW_DEBUG_WIDGETS = import.meta.env.VITE_SHOW_DEBUG_WIDGETS !== "false";

export const ExperimentDebugWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const experiment = getExperiment();

  if (!SHOW_DEBUG_WIDGETS || !experiment) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 font-mono text-xs">
      {open ? (
        <div className="w-72 rounded-lg border border-purple-300 bg-purple-50 p-3 text-purple-950 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold">Experiment (debug)</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-purple-700 hover:text-purple-950"
            >
              ✕
            </button>
          </div>
          <dl className="space-y-1.5">
            <div>
              <dt className="text-purple-700">variant</dt>
              <dd className="break-all font-semibold">
                {experiment.is_control ? "control" : experiment.variation_id}
              </dd>
            </div>
            <div>
              <dt className="text-purple-700">experiment_id</dt>
              <dd className="break-all">{experiment.experiment_id}</dd>
            </div>
            <div>
              <dt className="text-purple-700">variation_id</dt>
              <dd className="break-all">{experiment.variation_id}</dd>
            </div>
            {Object.keys(experiment.config ?? {}).length > 0 && (
              <div>
                <dt className="text-purple-700">config</dt>
                <dd>
                  <pre className="mt-1 overflow-x-auto rounded bg-purple-950 p-2 text-purple-50">
                    {JSON.stringify(
                      Object.fromEntries(
                        Object.entries(experiment.config).map(([key, { value }]) => [key, value]),
                      ),
                      null,
                      2,
                    )}
                  </pre>
                </dd>
              </div>
            )}
          </dl>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full border border-purple-300 bg-purple-50 px-3 py-1.5 text-purple-950 shadow-lg hover:bg-purple-100"
        >
          🧪 {experiment.is_control ? "control" : experiment.variation_id}
        </button>
      )}
    </div>
  );
};
