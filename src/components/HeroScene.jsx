import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

/** The Three.js layer: floating dots, two rings and five wireframe cubes. */
export default function HeroScene({ mouse }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas.parentElement;
    const still = prefersReducedMotion();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) {
      console.warn(e); // WebGL unavailable: the hero still works without the 3D layer
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    cam.position.z = 10;

    const n = 260;
    const positions = new Float32Array(n * 3).map(() => (Math.random() - 0.5) * 18);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dots = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffb45e, size: 0.07 }));
    scene.add(dots);

    const rings = [3.2, 4].map((s, i) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(s, 0.025, 8, 120),
        new THREE.MeshBasicMaterial({
          color: i ? 0x7fb0ff : 0xff7a0a,
          transparent: true,
          opacity: 0.7,
        })
      );
      m.position.x = 2;
      scene.add(m);
      return m;
    });

    const cubes = [0, 1, 2, 3, 4].map((i) => {
      const m = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.6, 0.6, 0.6)),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })
      );
      m.position.set(i * 1.3 - 1.5, (i % 2 ? 3 : -3) + i * 0.2, 1);
      scene.add(m);
      return m;
    });

    const size = () => {
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    window.addEventListener('resize', size);
    size();

    let raf;
    const draw = (ms) => {
      const t = ms / 1000;
      dots.rotation.y = t * 0.05;
      rings.forEach((m, i) => {
        m.rotation.x = 1.2 + i * 0.3 + Math.sin(t * 0.4) * 0.2;
        m.rotation.y = t * (i ? -0.3 : 0.4);
      });
      cubes.forEach((c, i) => {
        c.rotation.set(t * 0.5 + i, t * 0.4, 0);
        c.position.y += Math.sin(t + i) * 0.003;
      });
      cam.position.x += (mouse.current.x * 2 - cam.position.x) * 0.05;
      cam.lookAt(0, 0, 0);
      renderer.render(scene, cam);
      if (!still) raf = requestAnimationFrame(draw);
    };
    draw(0);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
    };
  }, [mouse]);

  return <canvas ref={canvasRef} />;
}
