import React, {useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './viewer.module.css';

function Scan({url, onReady, onError}) {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    let disposed = false;
    let destroy;
    const fail = () => !disposed && onError();
    const timeout = setTimeout(fail, 60000);
    element.addEventListener('webglcontextlost', fail);
    async function start() {
      if (!element.getContext('webgl2', {antialias: false})) return fail();
      const {mount} = await import('./scene');
      if (disposed) return;
      destroy = mount(element, url, () => {
        clearTimeout(timeout);
        if (!disposed) onReady();
      }, fail);
    }
    start().catch(fail);
    return () => {
      disposed = true;
      clearTimeout(timeout);
      element.removeEventListener('webglcontextlost', fail);
      destroy?.();
    };
  }, [url, onReady, onError]);
  return <canvas ref={canvas} tabIndex={0} aria-label="2026 Argos robot. Arrow keys rotate, plus and minus zoom, Home resets." />;
}

export default function RobotViewer({photo}) {
  const url = useBaseUrl('/files/1756_2026_Robot.sog');
  const [mode, setMode] = useState('photo');
  const ready = React.useCallback(() => setMode('scan'), []);
  const fail = React.useCallback(() => setMode('error'), []);
  const active = mode === 'scan';
  const loading = mode === 'loading';
  return (
    <figure className={styles.viewer}>
      <div className={styles.stage}>
        {(loading || active) && <Scan url={url} onReady={ready} onError={fail} />}
        {!active && <img src={photo} alt="Team 1756’s 2026 REBUILT robot" />}
      </div>
      <figcaption>
        <span aria-live="polite">
          {mode === 'photo' && '2026 REBUILT · 3D scan (14\u00a0MB)'}
          {loading && 'Loading 3D scan…'}
          {active && 'Drag to rotate · Scroll or pinch to zoom'}
          {mode === 'error' && '3D unavailable. Showing the robot photo.'}
        </span>
        <button type="button" onClick={() => setMode(active || loading ? 'photo' : 'loading')}>
          {active ? 'Show photo' : loading ? 'Cancel' : mode === 'error' ? 'Retry 3D' : 'View in 3D'}
        </button>
      </figcaption>
    </figure>
  );
}
