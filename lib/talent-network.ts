export function getTalentIntakeConfig() {
  if (process.env.JGR_TALENT_NETWORK_ENABLED !== "1") return null;
  const key = process.env.HAPPLICANT_API_KEY?.trim();
  return key ? { key } : null;
}
