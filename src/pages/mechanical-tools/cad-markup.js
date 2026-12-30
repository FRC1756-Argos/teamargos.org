import React from 'react';
import Layout from '@theme/Layout';
import ToolFrame from '../../components/ToolFrame';

export default function CadMarkupPage() {
  return (
    <Layout
      title="CAD Markup Sketch"
      description="Drop in a CAD screenshot, set its scale, then drag true-size motors, gears, belts and sprockets onto it to show an AI assistant or teammate what to design."
      noFooter
    >
      <main>
        <ToolFrame src="/tools/cad-markup.html" title="CAD Markup Sketch" />
      </main>
    </Layout>
  );
}
