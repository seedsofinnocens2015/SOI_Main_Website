import PageHeading from '@/app/Components/PageHeading';
import Section from '@/app/Components/Section';
import DoctorDetailsSection from '@/app/Components/DoctorDetailsSection';
import { notFound } from 'next/navigation';
import doctorsData from '@/app/data/doctors-data.json';
import { getDoctorProfilePath, getVisibleDoctors } from '@/app/utils/doctorProfilePath';
import { getSeoMetadata } from '@/app/utils/seoMetadata';

const visibleDoctors = getVisibleDoctors(doctorsData);
const GENETIC_EXPERT_SLUGS = new Set([
  'dr-alpana-razdan',
  'dr-ranjana-mishra-ivf-specialist',
]);

const isGeneticExpertDoctor = (doctor) => GENETIC_EXPERT_SLUGS.has(doctor?.newSlug);

export async function generateMetadata({ params }) {
  const { doctorSlug } = await params;
  const doctor = visibleDoctors.find((d) => d.newSlug === doctorSlug && isGeneticExpertDoctor(d));
  if (!doctor) return { title: 'Not Found' };

  const seoMetadata = await getSeoMetadata({
    pageUrl: `/genetic-expert/${doctorSlug}`,
    hierarchyCandidates: [['Doctors', 'All IVF Specialists - Profiles'], ['Doctors'], []],
  });
  if (seoMetadata?.title || seoMetadata?.description) {
    return seoMetadata;
  }

  return {
    title: `${doctor.name} | ${doctor.subtitle} | Seeds of Innocens`,
    description: doctor.description
      ? doctor.description[0]
      : `Meet ${doctor.name}, ${doctor.subtitle} at Seeds of Innocens IVF Centre.`,
  };
}

export async function generateStaticParams() {
  return visibleDoctors
    .filter((d) => isGeneticExpertDoctor(d))
    .map((d) => ({
      doctorSlug: d.newSlug,
    }));
}

const GeneticExpertDoctorPage = async ({ params }) => {
  const { doctorSlug } = await params;
  const doctor = visibleDoctors.find((d) => d.newSlug === doctorSlug && isGeneticExpertDoctor(d));
  if (!doctor) notFound();

  const otherDoctors = visibleDoctors
    .filter((d) => d.slug !== doctor.slug)
    .slice(0, 5)
    .map((d) => ({
      name: d.name,
      imageUrl: d.image,
      profession: d.subtitle,
      experience: d.experience,
      link: getDoctorProfilePath(d),
    }));

  return (
    <div className="cs_doctor_details_page">
      <Section
        className={'cs_page_heading cs_bg_filed cs_center'}
        backgroundImage={doctor.headerImage || '/assets/img/Top-Header.webp'}
      >
        <PageHeading
          data={{
            title: doctor.name,
            ...(doctor.uspTitle ? { uspTitle: doctor.uspTitle } : {}),
          }}
        />
      </Section>
      <Section topSpaceLg="80" topSpaceMd="110" bottomSpaceLg="80" bottomSpaceMd="120">
        <DoctorDetailsSection data={doctor} otherDoctors={otherDoctors} />
      </Section>
    </div>
  );
};

export default GeneticExpertDoctorPage;
