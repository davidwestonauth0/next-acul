// Raw shape of `window.universal_login_context.organization.branding`, as the ACUL SDK's
// own OrganizationContext type declares it — snake_case, matching the server payload
// (see @auth0/auth0-acul-js's models/organization.d.ts). Only two colors are supported
// here (primary, page_background) — organization branding has no separate accent/link
// color field the way the tenant-level theme does.
type RawOrgBranding = {
  logo_url?: string;
  colors?: {
    primary?: string;
    page_background?: string;
  };
};

export type OrgBranding = {
  logoUrl?: string;
  colors: {
    primary?: string;
    pageBackground?: string;
  };
};

/**
 * Reads organization branding straight off the global context rather than through a
 * specific screen's manager instance, so it's usable from BrandProvider — which mounts
 * above any one screen's `new XInstance()` call — without threading a manager prop
 * through every screen. `window.universal_login_context`'s type already carries a string
 * index signature (declared in lib/experiment.ts), so `.organization` here resolves to
 * `unknown` rather than erroring; the cast below is this module's only trust boundary.
 */
export function getOrganizationBranding(): OrgBranding | null {
  if (typeof window === "undefined") return null;
  const organization = window.universal_login_context?.organization as
    | { branding?: RawOrgBranding | null }
    | undefined;
  const branding = organization?.branding;
  if (!branding) return null;

  const primary = branding.colors?.primary;
  const pageBackground = branding.colors?.page_background;
  if (!branding.logo_url && !primary && !pageBackground) return null;

  return {
    logoUrl: branding.logo_url,
    colors: { primary, pageBackground },
  };
}
