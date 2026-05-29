'use client';

import React from 'react';
import { Box, Container } from '@/design-system/components';
import DashboardHeader from './_components/DashboardHeader';
import StatsGrid from './_components/StatsGrid';
import ViewsChart from './_components/ViewsChart';
import CategoriesChart from './_components/CategoriesChart';
import EngagementChart from './_components/EngagementChart';
import TopPostsSection from './_components/TopPostsSection';
import TrafficSourcesSection from './_components/TrafficSourcesSection';
import RecentActivitySection from './_components/RecentActivitySection';
import AIBanner from './_components/AIBanner';

export default function DashboardPage() {
  return (
    <Container
      size="2xl"
      padding="md"
      className="py-6 md:py-8 space-y-8 animate-in fade-in duration-300 bg-[var(--color-bg-primary)] min-h-screen"
    >

      {/* Page Header */}
      <DashboardHeader />

      {/* Stats Grid */}
      <StatsGrid />

      {/* Charts Section */}
      {/* <Box display="grid" gridTemplateColumns={{ base: 1, lg: 12 }} gap="lg">
        <ViewsChart />
        <CategoriesChart />
        <EngagementChart />
      </Box> */}

      {/* Grid: Top Performing Posts, Traffic Sources, Recent Activity */}
      {/* <Box display="grid" gridTemplateColumns={{ base: 1, lg: 12 }} gap="lg">
        <TopPostsSection />
        <TrafficSourcesSection />
        <RecentActivitySection />
      </Box> */}

      {/* Bottom AI Content Helper Banner */}
      {/* <AIBanner /> */}

    </Container>
  );
}
