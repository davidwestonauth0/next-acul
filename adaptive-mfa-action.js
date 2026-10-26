/**
 * Auth0 Post-Login Action: challenges with an enrolled MFA factor when Adaptive MFA's risk
 * assessment flags this login as a new/unrecognized device or as impossible travel from the
 * user's last login — rather than relying on Auth0's own built-in low/medium/high confidence
 * threshold for every risk signal. The two assessors checked here are a deliberate subset: this
 * only challenges on signals specific to "is this really the same person on the same device",
 * not on broader signals (e.g. untrusted IP) that `event.authentication.riskAssessment` may also
 * carry — add their assessor keys below if you want this action to react to those too.
 *
 * Risk assessment is only present when Adaptive MFA is enabled for the tenant (Dashboard >
 * Security > Multi-factor Auth > Adaptive MFA) — this action no-ops entirely otherwise.
 *
 * @param {Event} event - Details about the user and the context in which they are logging in.
 * @param {PostLoginAPI} api - Interface whose methods can be used to change the behavior of the login.
 */
exports.onExecutePostLogin = async (event, api) => {
  const riskAssessment = event.authentication?.riskAssessment;
  if (!riskAssessment) {
    // Adaptive MFA isn't enabled for this tenant (or this connection/client is excluded from
    // it) — there's nothing to read, so nothing to challenge on beyond Auth0's own defaults.
    console.log("[AdaptiveMfa] no risk assessment on this login — Adaptive MFA not active, skipping.");
    return;
  }

  console.log("[AdaptiveMfa] confidence score:", riskAssessment.confidence);

  const assessments = riskAssessment.assessments || {};
  const newDevice = assessments.NewDevice;
  const impossibleTravel = assessments.ImpossibleTravel;

  console.log("[AdaptiveMfa] NewDevice assessment:", newDevice);
  console.log("[AdaptiveMfa] ImpossibleTravel assessment:", impossibleTravel);

  // Each assessor reports `low` confidence both when it genuinely detected something risky and
  // when the assessment couldn't be completed at all (code "assessment_not_available") — Auth0's
  // own docs call this out explicitly. Both cases are treated as "can't vouch for this login" and
  // challenged, rather than silently trusting it because this one signal happened to be unavailable.
  const isUnknownDevice = newDevice?.confidence === "low";
  const isImpossibleTravel = impossibleTravel?.confidence === "low";

  if (!isUnknownDevice && !isImpossibleTravel) {
    console.log("[AdaptiveMfa] device recognized and no impossible travel detected — no challenge required.");
    return;
  }

  console.log("[AdaptiveMfa] triggering MFA challenge:", { isUnknownDevice, isImpossibleTravel });

  // Only challenge with factors the user has actually already enrolled — there's no enrollment
  // flow here, just a step-up on an existing one. A user with nothing enrolled can't be
  // challenged at all; log that explicitly rather than calling an API that would have nothing to
  // offer them.
  const enrolledFactors = event.user.enrolledFactors || [];
  if (enrolledFactors.length === 0) {
    console.log("[AdaptiveMfa] risk signal present but user has no enrolled factors — cannot challenge, allowing login.");
    return;
  }

  api.authentication.challengeWithAny(
    enrolledFactors.map((factor) => ({ type: factor.type }))
  );
};
