'use client';

import React from 'react';
import { getAllIvfCosts } from '@/app/utils/ivfCostData';
import HomeLinksDropdown from '../HomeLinksDropdown';

const IvfCostDropdown = () => {
  const costList = getAllIvfCosts();

  const items = (costList || []).map((item) => ({
    key: item.id || item.slug,
    label: item.hometitle || item.title,
    href: `/cost/${item.slug}/`,
  }));

  return (
    <HomeLinksDropdown
      titleAccent="IVF COST"
      titleRest="IN OUR CENTERS"
      items={items}
      sectionClassName="cs_cost_dropdown_section pt-2 pb-2"
    />
  );
};

export default IvfCostDropdown;
