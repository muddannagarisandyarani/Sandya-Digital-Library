import { CAREER_ROLES_PART_1 } from './careerRolesPart1';
import { CAREER_ROLES_PART_2 } from './careerRolesPart2';

export const CAREER_ROLES = [...CAREER_ROLES_PART_1, ...CAREER_ROLES_PART_2];

export function getCareerRoleBySlug(slug) {
  return CAREER_ROLES.find((r) => r.slug === slug) || null;
}
