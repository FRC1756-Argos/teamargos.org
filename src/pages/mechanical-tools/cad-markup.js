import React from 'react';
import Layout from '@theme/Layout';
import ToolFrame from '../../components/ToolFrame';

export default function CadMarkupPage() {
  return (
    <Layout
      title="CAD Markup Sketch"
      description="Drop in a CAD screenshot, set its scale, then drag true-size motors, gears, belts and sprockets onto it and sketch the design you want."
      noFooter
    >
      <main>
        <ToolFrame src="/tools/cad-markup.html" title="CAD Markup Sketch" />
      </main>
    </Layout>
  );
}
