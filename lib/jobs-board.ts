export type OpenRole = {
  slug: string;
  title: string;
  /** Omit for an approved confidential employer name. Do not list confidential searches. */
  employer?: string;
  location: string;
  compensation?: string;
  applicationUrl: string;
};

/** Only include currently open, client-approved public roles. */
const openRoles: readonly OpenRole[] = [];

export function isJobsBoardEnabled() {
  return process.env.JGR_JOBS_BOARD_ENABLED === "1";
}

export function validateOpenRoles(roles: readonly OpenRole[]): readonly OpenRole[] {
  const slugs = new Set<string>();
  const links = new Set<string>();
  for (const role of roles) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(role.slug) || slugs.has(role.slug)) {
      throw new Error("Open Roles needs a unique slug for each listing.");
    }
    if (!role.title.trim() || !role.location.trim()) {
      throw new Error("Each open role needs a title and stated location or remote status.");
    }
    const link = new URL(role.applicationUrl);
    if (link.protocol !== "https:" || link.username || link.password || links.has(link.href)) {
      throw new Error("Each open role needs one unique HTTPS application link.");
    }
    slugs.add(role.slug);
    links.add(link.href);
  }
  return roles;
}

export function getOpenRoles() {
  return validateOpenRoles(openRoles);
}
