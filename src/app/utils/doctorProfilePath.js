const GENETIC_EXPERT_SLUGS = new Set([
  'dr-alpana-razdan',
  'dr-ranjana-mishra-ivf-specialist',
]);

export const isDoctorHidden = (doctor) => Boolean(doctor?.hidden);

export const getVisibleDoctors = (doctors = []) =>
  (Array.isArray(doctors) ? doctors : []).filter((doctor) => !isDoctorHidden(doctor));

export const findDoctorByName = (name, doctors = [], { includeHidden = false } = {}) => {
  if (!name || typeof name !== 'string') return null;
  const normalized = name.toLowerCase().trim();
  const list = includeHidden
    ? (Array.isArray(doctors) ? doctors : [])
    : getVisibleDoctors(doctors);
  return list.find((d) => d.name?.toLowerCase().trim() === normalized) || null;
};

export const isDoctorAuthorHidden = (authorName, doctors = []) => {
  const matched = findDoctorByName(authorName, doctors, { includeHidden: true });
  return isDoctorHidden(matched);
};

export const getDoctorProfilePath = (doctor) => {
  const doctorSlug = doctor?.newSlug || `${doctor?.slug}-ivf-specialist`;
  if (!doctorSlug) return '/ivf-doctors';

  const basePath = GENETIC_EXPERT_SLUGS.has(doctorSlug) ? '/genetic-expert' : '/ivf-doctor';
  return `${basePath}/${doctorSlug}`;
};
