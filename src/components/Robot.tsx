import { Camera, Renderer } from 'ogl';
import { useEffect, useRef } from 'react';
import { buildRobot } from './robotModel';

interface RobotProps {
  scene: number;
  guide?: boolean;
  paused?: boolean;
}

export function Robot({ scene, guide = false, paused = false }: RobotProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ scene, paused });
  const refresh = useRef(() => {});

  useEffect(() => {
    state.current = { scene, paused };
    refresh.current();
  }, [scene, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, visible = false, t = 0, last = 0;
    let gazeX = 0, gazeY = 0, x = 0, y = 0;
    let robot: ReturnType<typeof buildRobot> | undefined;
    let renderer: Renderer, camera: Camera;
    const follow = (event: PointerEvent) => {
      if (!visible || motion.matches || event.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      gazeX = Math.tanh((event.clientX - rect.left - rect.width / 2) / rect.width);
      gazeY = Math.tanh((event.clientY - rect.top - rect.height * .4) / rect.height);
    };
    function draw(now: number) {
      if (!robot) return;
      const { scene, paused } = state.current;
      const still = motion.matches || paused;
      const dt = Math.min(.065, (now - last) / 1000);
      if (dt > .03 || still || !last) {
        last = now;
        if (!still) t += dt;
        const { head, expression } = robot;
        const ease = still ? 1 : 1 - Math.exp(-5 * dt);
        const lookX = guide ? [.7, -.35, .45][scene] : (motion.matches ? 0 : gazeX);
        const lookY = guide ? .48 : (motion.matches ? 0 : gazeY);
        x += (lookX - x) * ease;
        y += (lookY - y) * ease;
        const sway = Math.sin(t * 1.8);
        const turn = guide ? .5*x : -.39 + .46*x;
        head.rotation.set(.16*y - .035 + .034*sway, turn + .048*Math.sin(t), .075 + .042*sway - .085*x);
        head.position.y = (guide ? 0 : .44) + .024 * sway;
        const blink = Math.max(0, 1 - Math.abs((t % 4.6) - 3.2) * 9);
        expression.set([x * .104, -y * .129, still ? 1 : 1 - blink * .96, scene === 2 ? 1.55 : .0]);
        renderer.render({ scene: robot.root, camera });
        canvas?.classList.add('ready');
      }
      if (!still && visible) frame = requestAnimationFrame(draw);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (!robot) {
        if (!canvas!.getContext('webgl2', { alpha: true, antialias: true })) return;
        const size = Math.min(guide ? 400 : 1024, Math.ceil(canvas!.clientWidth * Math.min(devicePixelRatio, 2)));
        renderer = new Renderer({ canvas: canvas!, width: size, height: size, alpha: true, antialias: true });
        const extent = guide ? 1.88 : 1.75;
        camera = new Camera(renderer.gl, { left: -extent, right: extent, top: extent, bottom: -extent });
        camera.position.z = 10;
        robot = buildRobot(renderer.gl, guide);
      }
      last = 0;
      draw(performance.now());
    }
    refresh.current = update;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    motion.addEventListener('change', update);
    if (!guide) window.addEventListener('pointermove', follow, {passive: true});
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', follow);
      motion.removeEventListener('change', update);
      robot?.dispose();
    };
  }, [guide]);

  return (
    <div className="robot" aria-hidden="true">
      <canvas ref={canvasRef} />
      <img src={`${import.meta.env.BASE_URL}kaelune.webp`} width="1254" height="1254" alt="" />
    </div>
  );
}
