'use client';

import React from 'react';
import { WorkspaceShell } from '@/components/workspace/WorkspaceShell';
import { ResumeProvider } from '@/context/ResumeContext';

export default function HomePage() {
  return (
    <ResumeProvider>
      <WorkspaceShell />
    </ResumeProvider>
  );
}
