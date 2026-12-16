'use client';

import React from 'react';
import centerBlogsData from '@/app/data/centerblogs.json';
import HomeLinksDropdown from '../HomeLinksDropdown';

const IvfDoctorsDropdown = () => {
  const blogsList = Array.isArray(centerBlogsData)
    ? centerBlogsData
    : centerBlogsData?.centerBlogs || [];

  const items = (blogsList || []).map((item, index) => ({
    key: item.slug || item.id || index,
    label: item.hometitle || item.title,
    href: item.href || `/doctor/${item.slug}/`,
  }));

  return (
    <HomeLinksDropdown
      titleAccent="IVF DOCTORS"
      titleRest="IN INDIA"
      items={items}
      sectionClassName="cs_cost_dropdown_section pt-2 pb-4"
    />
  );
};

export default IvfDoctorsDropdown;
