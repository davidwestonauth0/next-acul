type SubmittedFormData = Record<string, string | number | boolean | undefined | null> | null | undefined;

export function getPrefilledRememberMe(submittedFormData: SubmittedFormData): boolean {
  const value = submittedFormData?.["ulp-remember-me"];
  return value === true || value === "true" || value === 1 || value === "1";
}
