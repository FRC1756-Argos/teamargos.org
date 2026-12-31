import React from 'react';
import Layout from '@theme/Layout';
import BrowserOnly from '@docusaurus/BrowserOnly';
import ToolFrame from '../../components/ToolFrame';
import mechanisms from '@site/src/data/mechanisms.json';

// The tool runs in a frame and reads this, so mechanisms added to the site's library show up in it too
if (typeof window !== 'undefined') {
  window.argosMechanisms = mechanisms;
}

export default function CadMarkupPage() {
  return (
    <Layout
      title="CAD Markup Sketch"
      description="Drop in a CAD screenshot, set its scale, then drag true-size motors, gears, belts and sprockets onto it and sketch the design you want."
      noFooter
    >
      <main>
        {/* BrowserOnly, so the list above is set before the tool loads and reads it */}
        <BrowserOnly>
          {() => <ToolFrame src="/tools/cad-markup.html" title="CAD Markup Sketch" />}
        </BrowserOnly>
      </main>
    </Layout>
  );
}
