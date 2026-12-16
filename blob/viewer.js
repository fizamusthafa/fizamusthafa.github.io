import {
  AnimationMixer, DirectionalLight, HemisphereLight, LoopOnce, LoopRepeat,
  PerspectiveCamera, Scene, Vector2, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import modelBytes from "./blob-fiza.glb";

async function mountViewer(figure) {
  const stage = figure.querySelector(".blob-stage");
  const controls = figure.querySelector(".blob-controls");
  const pose = controls.querySelector("select");
  const toggle = controls.querySelector("button");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL 2 is unavailable");

  const { scene: model, animations } = await new GLTFLoader().parseAsync(modelBytes.buffer, "");
  const defaultPose = "Peek";
  if (!animations.some(clip => clip.name === defaultPose) || !animations.some(clip => clip.name === "Wave")) {
    throw new Error("The Blob Fiza model must include the Peek and Wave clips");
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(31, 1, 0.05, 60);
  const renderer = new WebGLRenderer({ canvas, context });
  renderer.setClearColor(0, 0);
  scene.add(model, new HemisphereLight(0xfff6f1, 0xffdfeb, 1.61));
  for (const [x, y, z, color, intensity] of [
    [-3, 5, 5, 0xffeedc, 2.12], [4, 1, 3, 0xe2eaff, 0.83], [2, 4, -4, 0xffc697, 4.65],
  ]) {
    const light = new DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }

  const mixer = new AnimationMixer(model);
  const actions = new Map(animations.map(clip => [clip.name, mixer.clipAction(clip)]));
  for (const name of actions.keys()) pose.add(new Option(name, name));

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const head = model.getObjectByName("Head");
  const eyes = ["BeanL", "LightL", "BeanR", "LightR"].map(name => {
    const part = model.getObjectByName(name);
    return { part, rest: part.position.clone() };
  });
  const peekRotation = head.rotation.clone();
  const gaze = new Vector2();
  const target = new Vector2();
  let active, beforeWave, drag;
  let inView = false;
  let playing = !reducedMotion.matches;
  let frame = 0;
  let previousTime = 0;

  function draw() {
    renderer.render(scene, camera);
  }

  function look() {
    head.rotation.copy(peekRotation);
    head.rotation.y += gaze.x * 0.105;
    head.rotation.x += gaze.y * 0.055;
    for (const { part, rest } of eyes) {
      part.position.x = rest.x + gaze.x * 0.018;
      part.position.y = rest.y - gaze.y * 0.009;
    }
  }

  function select(name, once = false) {
    const next = actions.get(name);
    const peek = name === defaultPose;
    if (active?.paused) {
      target.set(0, 0);
      gaze.set(0, 0);
      look();
    }
    if (peek) mixer.stopAllAction();
    else if (active && active !== next) active.fadeOut(0.18);
    next.reset().setLoop(once ? LoopOnce : LoopRepeat, once ? 1 : Infinity);
    if (!peek && active && active !== next) next.fadeIn(0.18);
    next.play();
    if (peek) {
      // Hold the open-eyed midpoint instead of looping the full duck and swivel.
      next.time = next.getClip().duration / 2;
      next.paused = true;
      mixer.update(0);
      peekRotation.copy(head.rotation);
    }
    active = next;
    pose.value = name;
    stage.dataset.pose = name;
  }

  function animate(now) {
    const elapsed = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 1 / 60;
    previousTime = now;
    frame = 0;
    if (pose.value === defaultPose) {
      gaze.lerp(target, 1 - Math.exp(-elapsed * 12));
      if (gaze.distanceToSquared(target) < 0.00001) gaze.copy(target);
      look();
    } else {
      mixer.update(elapsed);
      if (!active.isRunning() && beforeWave) {
        select(beforeWave.name);
        playing = beforeWave.playing;
        beforeWave = undefined;
      }
    }
    draw();
    syncPlayback();
  }

  function syncPlayback() {
    const peeking = pose.value === defaultPose;
    if (playing && inView && !document.hidden && (!peeking || !gaze.equals(target))) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frame);
      frame = previousTime = 0;
    }
    const label = peeking ? (playing ? "Pause tracking" : "Follow mouse") : (playing ? "Pause" : "Play");
    if (toggle.textContent !== label) toggle.textContent = label;
  }

  function playWave() {
    beforeWave ??= { name: pose.value, playing };
    select("Wave", true);
    playing = true;
    syncPlayback();
  }

  pose.addEventListener("change", () => {
    beforeWave = undefined;
    select(pose.value);
    playing = pose.value !== defaultPose || !reducedMotion.matches;
    draw();
    syncPlayback();
  });
  toggle.addEventListener("click", () => {
    playing = !playing;
    syncPlayback();
  });
  reducedMotion.addEventListener("change", ({ matches }) => {
    if (matches) {
      playing = false;
      if (beforeWave) beforeWave.playing = false;
    }
    syncPlayback();
  });

  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || !inView || !playing || drag || pose.value !== defaultPose) return;
    const rect = stage.getBoundingClientRect();
    target.set(
      (event.clientX - rect.left - rect.width / 2) / rect.width,
      (event.clientY - rect.top - rect.height * 0.82) / rect.height,
    ).clampScalar(-1, 1);
    syncPlayback();
  });
  function centerGaze() {
    target.set(0, 0);
    syncPlayback();
  }
  document.documentElement.addEventListener("pointerleave", centerGaze);
  window.addEventListener("blur", centerGaze);

  canvas.tabIndex = 0;
  canvas.setAttribute("role", "button");
  canvas.setAttribute("aria-label", "Blob Fiza. Use the arrow keys to turn, or press Enter to wave.");
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { start: event.clientX, angle: model.rotation.y, moved: false };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", event => {
    if (!drag || !event.isPrimary) return;
    const dx = event.clientX - drag.start;
    if (Math.abs(dx) >= 5) drag.moved = true;
    if (!drag.moved) return;
    model.rotation.y = drag.angle + dx * 0.012;
    draw();
  });
  canvas.addEventListener("pointerup", event => {
    if (drag && event.isPrimary && !drag.moved) playWave();
  });
  canvas.addEventListener("lostpointercapture", () => { drag = undefined; });
  canvas.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!event.repeat) playWave();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      model.rotation.y += event.key === "ArrowRight" ? 0.25 : -0.25;
      draw();
    }
  });

  function fit() {
    const { clientWidth: width, clientHeight: height } = stage;
    camera.aspect = width / height;
    camera.position.z = Math.max(7.6, 6.6 / camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(width, height, false);
    draw();
  }

  select(defaultPose);
  fit();
  stage.prepend(canvas);
  figure.dataset.ready = "true";
  controls.hidden = false;
  new ResizeObserver(fit).observe(stage);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(stage);
  document.addEventListener("visibilitychange", syncPlayback);
  syncPlayback();
}

const figure = document.querySelector(".blob-figure");
mountViewer(figure).catch(error => {
  console.warn("Blob Fiza could not start in 3D:", error);
  const status = figure.querySelector(".blob-status");
  status.hidden = false;
  status.textContent = "3D couldn't load. Here's her Peek pose.";
});
