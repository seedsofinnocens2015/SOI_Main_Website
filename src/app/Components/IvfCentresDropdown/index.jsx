'use client';

import React from 'react';
import HomeLinksDropdown from '../HomeLinksDropdown';

const IVF_CENTRES = [
  { label: 'IVF Centre In Malviya Nagar', href: '/delhi/best-ivf-centre-in-malviyanagar/' },
  { label: 'IVF Centre In Janakpuri', href: '/delhi/best-ivf-centre-in-janakpuri/' },
  { label: 'IVF Centre In Pitampura', href: '/delhi/best-ivf-centre-in-pitampura/' },
  { label: 'IVF Centre In Ghaziabad', href: '/uttar-pradesh/best-ivf-centre-in-ghaziabad/' },
  { label: 'IVF Centre In Gorakhpur', href: '/uttar-pradesh/best-ivf-centre-in-gorakhpur/' },
  { label: 'IVF Centre In Lucknow', href: '/uttar-pradesh/best-ivf-centre-in-lucknow/' },
  { label: 'IVF Centre In Kanpur', href: '/uttar-pradesh/best-ivf-centre-in-kanpur/' },
  { label: 'IVF Centre In Meerut', href: '/uttar-pradesh/best-ivf-centre-in-meerut/' },
  { label: 'IVF Centre In Agra', href: '/uttar-pradesh/best-ivf-centre-in-agra/' },
  { label: 'IVF Centre in Gurgaon', href: '/haryana/best-ivf-centre-in-gurgaon/' },
  { label: 'IVF Centre In Faridabad', href: '/haryana/best-ivf-centre-in-faridabad/' },
  { label: 'IVF Centre In Patna', href: '/bihar/best-ivf-centre-in-patna/' },
  { label: 'IVF Centre In Muzaffarpur', href: '/bihar/best-ivf-centre-in-muzaffarpur/' },
  { label: 'IVF Centre In Kochi', href: '/kerala/best-ivf-centre-in-kochi/' },
  { label: 'IVF Centre In Kasaragod', href: '/kerala/best-ivf-centre-in-kasaragod/' },
  { label: 'IVF Centre In Guwahati', href: '/assam/best-ivf-centre-in-guwahati/' },
  { label: 'IVF Centre In Haldwani', href: '/uttarakhand/best-ivf-centre-in-haldwani/' },
  { label: 'IVF Centre In Ranchi', href: '/jharkhand/best-ivf-centre-in-ranchi/' },
  { label: 'IVF Centre In Kolkata', href: '/west-bengal/best-ivf-centre-in-kolkata/' },
  { label: 'IVF Centre In Jammu', href: '/jammu-kashmir/best-ivf-centre-in-jammu/' },
  { label: 'IVF Centre In India', href: '/best-ivf-centre-in-india/' },
  { label: 'IVF Center In Oman', href: '/best-ivf-centre-in-mabela-muscat/' },
].map((item) => ({
  key: item.href,
  label: item.label,
  href: item.href,
}));

const IvfCentresDropdown = () => {
  return (
    <HomeLinksDropdown
      titleAccent="IVF CENTRES"
      titleRest="IN KEY LOCATIONS"
      items={IVF_CENTRES}
      sectionClassName="cs_cost_dropdown_section pt-2 pb-2"
    />
  );
};

export default IvfCentresDropdown;
