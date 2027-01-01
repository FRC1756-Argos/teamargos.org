import {Application, Asset, Color, Entity} from 'playcanvas';

export function mount(canvas, url, ready, fail) {
  const app = new Application(canvas, {graphicsDeviceOptions: {antialias: false}});
  app.autoRender = false;
  const camera = new Entity('Camera');
  camera.addComponent('camera', {clearColor: new Color(.12, .13, .15), fov: 38, nearClip: .01, farClip: 10});
  app.root.addChild(camera);
  let yaw, pitch, distance;
  function draw() {
    pitch = Math.max(.06, Math.min(1.5, pitch));
    distance = Math.max(.45, Math.min(3, distance));
    // Keep the robot in frame when the phone layout is nearly square.
    const fit = Math.max(1, 1.48 * canvas.clientHeight / canvas.clientWidth);
    const r = fit * distance * Math.cos(pitch);
    camera.setPosition(r * Math.sin(yaw), .08 + fit * distance * Math.sin(pitch), r * Math.cos(yaw));
    camera.lookAt(0, .08, 0);
    app.renderNextFrame = true;
  }
  function reset() {
    yaw = .65;
    pitch = .45;
    distance = 1.21;
    draw();
  }
  reset();
  const resize = new ResizeObserver(() => {
    app.graphicsDevice.maxPixelRatio = Math.min(devicePixelRatio, 1.5);
    app.graphicsDevice.resizeCanvas(canvas.clientWidth, canvas.clientHeight);
    draw();
  });
  resize.observe(canvas);
  const events = new AbortController();
  const listen = (type, handler) => canvas.addEventListener(type, handler, {signal: events.signal});
  const points = new Map();
  const span = () => {
    const [a, b] = points.values();
    return Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY));
  };
  listen('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId, e);
  });
  listen('lostpointercapture', e => points.delete(e.pointerId));
  listen('pointermove', e => {
    const old = points.get(e.pointerId);
    if (!old) return;
    if (points.size === 1) {
      yaw -= (e.clientX - old.clientX) * .01;
      pitch += (e.clientY - old.clientY) * .01;
      points.set(e.pointerId, e);
    } else {
      const before = span();
      points.set(e.pointerId, e);
      distance *= before / span();
    }
    draw();
  });
  listen('wheel', e => {
    e.preventDefault();
    distance *= Math.exp(e.deltaY * .001);
    draw();
  });
  listen('keydown', e => {
    switch (e.key) {
      case 'ArrowLeft': yaw -= .15; break;
      case 'ArrowRight': yaw += .15; break;
      case 'ArrowUp': pitch += .1; break;
      case 'ArrowDown': pitch -= .1; break;
      case '+': case '=': distance *= .9; break;
      case '-': distance *= 1.1; break;
      case 'Home': reset(); break;
      default: return;
    }
    e.preventDefault();
    draw();
  });
  const asset = new Asset('2026 robot', 'gsplat', {url});
  asset.once('error', fail);
  asset.once('load', () => {
    if (events.signal.aborted) return;
    const robot = new Entity('Robot');
    robot.setEulerAngles(-90, 0, 0);
    robot.addComponent('gsplat', {asset, unified: false});
    app.root.addChild(robot);
    const sorter = robot.gsplat.instance.sorter;
    sorter.on('updated', () => { app.renderNextFrame = true; });
    sorter.once('updated', () => app.once('postrender', ready));
    draw();
  });
  app.assets.add(asset);
  app.start();
  app.assets.load(asset);
  return () => {
    events.abort();
    resize.disconnect();
    app.destroy();
  };
}
