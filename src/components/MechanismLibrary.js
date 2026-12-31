import React, {useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import mechanisms from '@site/src/data/mechanisms.json';
import styles from '../css/MechanismLibrary.module.css';

// Shows the Argos block CAD mechanisms from src/data/mechanisms.json.
//   <MechanismLibrary />               every mechanism, with buttons to filter by type
//   <MechanismLibrary type="Intake" /> only one type, for the page about that type
// The list and the pictures in static/mechanisms are exported from Fusion. Don't edit them by hand.

const firstOf = (list) => (list.find((m) => m.animated) || list[0]).file;

// drive, builtFor, watch and animation are in the data too, but are left off the page on purpose
function Facts({m}) {
  const rows = [
    ['From', m.source],
    ['Game', m.game],
    ['Game piece', m.piece],
    ['Fusion file', m.file],
  ].filter(([, value]) => value);
  return (
    <dl className={styles.facts}>
      {rows.map(([label, value]) => (
        <React.Fragment key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

function Mechanism({m, folder, shown, playing, onPlay}) {
  const moving = shown && playing && m.animated;
  return (
    <article id={m.file} className={styles.mechanism} hidden={!shown}>
      <div className={styles.stage}>
        <img src={`${folder}${m.file}.${moving ? 'gif' : 'png'}`} alt={`${m.title}: ${m.what}`} loading="lazy" width="720" height="720" />
        {m.animated && (
          <button type="button" className={styles.play} onClick={onPlay}>
            {playing ? 'Pause' : 'Play'}
          </button>
        )}
      </div>
      <div>
        <h3 className={styles.title}>
          {m.title}
          <a className="hash-link" href={`#${m.file}`} aria-label={`Direct link to ${m.title}`} title={`Direct link to ${m.title}`} />
        </h3>
        <p>{m.what}.</p>
        {m.steps && (
          <ol>
            {m.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        {m.view && (
          <p className={styles.link}>
            <a href={m.view} target="_blank" rel="noopener noreferrer">View the 3D model in your browser</a>
          </p>
        )}
        {m.original && (
          <p className={styles.link}>
            <a href={m.original} target="_blank" rel="noopener noreferrer">See the original CAD</a>
          </p>
        )}
        {m.link && (
          <p className={styles.link}>
            <a href={m.link} target="_blank" rel="noopener noreferrer">{linkText(m.link)}</a>
          </p>
        )}
      </div>
      <Facts m={m} />
    </article>
  );
}

function linkText(link) {
  if (/youtu/.test(link)) return 'Watch a video of the original robot';
  if (/\.pdf$/.test(link)) return "Read the original team's technical binder";
  if (/\/manual\//.test(link)) return "Read the original team's manual";
  return "Read the original team's release post";
}

export default function MechanismLibrary({type}) {
  const all = type ? mechanisms.filter((m) => m.type === type) : mechanisms;
  const types = [...new Set(all.map((m) => m.type))];
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(all.length ? firstOf(all) : null);
  const [playing, setPlaying] = useState(false);
  const top = useRef(null);
  const folder = useBaseUrl('/mechanisms/');
  const listed = filter === 'All' ? all : all.filter((m) => m.type === filter);

  // Start the animation after the page loads, unless the visitor has motion turned off
  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // A link such as #Ball_Tower_1756_2020 opens that mechanism
  useEffect(() => {
    const open = () => {
      const name = decodeURIComponent(window.location.hash.slice(1));
      if (mechanisms.some((m) => m.file === name && (!type || m.type === type))) {
        setFilter('All');
        setSelected(name);
        window.requestAnimationFrame(() => top.current?.scrollIntoView());
      }
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [type]);

  if (!all.length) {
    return null;
  }

  const choose = (event, file) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) {
      return; // let the browser open a new tab
    }
    event.preventDefault();
    window.history.replaceState(window.history.state, '', `#${file}`);
    setSelected(file);
    top.current?.scrollIntoView({behavior: playing ? 'smooth' : 'auto'});
  };

  const pick = (next) => {
    const list = next === 'All' ? all : all.filter((m) => m.type === next);
    setFilter(next);
    if (!list.some((m) => m.file === selected)) {
      setSelected(firstOf(list));
    }
  };

  return (
    <div className={styles.library} ref={top}>
      {all.map((m) => (
        <Mechanism key={m.file} m={m} folder={folder} shown={m.file === selected} playing={playing} onPlay={() => setPlaying(!playing)} />
      ))}
      {types.length > 1 && (
        <div className={styles.filters}>
          {['All', ...types].map((t) => (
            <button key={t} type="button" aria-pressed={t === filter} onClick={() => pick(t)}>
              {t} {t === 'All' ? all.length : all.filter((m) => m.type === t).length}
            </button>
          ))}
        </div>
      )}
      {all.length > 1 && (
        <div className={styles.grid}>
          {listed.map((m) => (
            <a key={m.file} href={`#${m.file}`} className={styles.card} aria-current={m.file === selected ? 'true' : undefined} onClick={(e) => choose(e, m.file)}>
              <span className={styles.stage}>
                <img src={`${folder}${m.file}.png`} alt="" loading="lazy" width="400" height="400" />
                {m.animated && !all.every((x) => x.animated) && <span className={styles.tag}>Animated</span>}
              </span>
              <strong>{m.title}</strong>
              <span>{m.credit}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
