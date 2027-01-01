import React from 'react';
import Layout from '@theme/Layout';
import ToolFrame from '../../components/ToolFrame';

export default function ShootOnTheMovePage() {
  return (
    <Layout
      title="Shoot on the Move"
      description="Tune a moving robot’s turret and take a scored shooting trial."
      noFooter
    >
      <main>
        <ToolFrame src="/tools/shoot-on-the-move.html" title="Shoot on the Move" />
      </main>
    </Layout>
  );
}
