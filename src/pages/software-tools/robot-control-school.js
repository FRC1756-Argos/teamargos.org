import React from 'react';
import Layout from '@theme/Layout';
import ToolFrame from '../../components/ToolFrame';

export default function RobotControlSchoolPage() {
  return (
    <Layout
      title="Robot Control School"
      description="Learn feedback and feedforward with interactive FRC lessons."
      noFooter
    >
      <main>
        <ToolFrame src="/tools/robot-control-school.html" title="Robot Control School" />
      </main>
    </Layout>
  );
}
