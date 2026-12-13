"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/** Decorative enhancement. All skills and navigation stay in semantic HTML. */
export function ExpertiseOrbit() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    let initialize: (() => void) | undefined;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && initialize) { initialize(); initialize = undefined; observer.disconnect(); }
    }, { rootMargin: "150px" });
    initialize = () => {
      import("three").then((THREE) => {
        if (disposed) return;
        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
        camera.position.z = 5.2;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setClearColor(0x000000, 0);
        el.appendChild(renderer.domElement);
        const group = new THREE.Group();
        const ringGeometry = new THREE.TorusGeometry(1.43, .006, 6, 100);
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xd5ff5f, transparent: true, opacity: .24 });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.scale.y = .48; ring.rotation.z = -.35; group.add(ring);
        const dotGeometry = new THREE.SphereGeometry(.025, 12, 12);
        const dotMaterial = new THREE.MeshBasicMaterial({ color: 0xd5ff5f });
        const dot = new THREE.Mesh(dotGeometry, dotMaterial);
        group.add(dot); scene.add(group);
        const resize = () => {
          const w = el.clientWidth, h = el.clientHeight;
          renderer.setSize(w, h); camera.aspect = w/h; camera.updateProjectionMatrix();
        };
        resize();
        const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(el);
        let targetX = 0, targetY = 0, visible = true, frame = 0;
        const move = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          targetY = ((event.clientX-rect.left)/rect.width-.5)*.28;
          targetX = ((event.clientY-rect.top)/rect.height-.5)*.16;
        };
        el.addEventListener("pointermove",move);
        const reset = () => { targetX = 0; targetY = 0; };
        el.addEventListener("pointerleave",reset);
        const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
        visibility.observe(el);
        const tick = (time: number) => {
          frame = requestAnimationFrame(tick);
          if (!visible || document.hidden) return;
          group.rotation.x += (targetX-group.rotation.x)*.05;
          group.rotation.y += (targetY-group.rotation.y)*.05;
          dot.position.set(Math.cos(time*.0003)*1.43, Math.sin(time*.0003)*.68, .15);
          renderer.render(scene,camera);
        };
        frame = requestAnimationFrame(tick);
        cleanup = () => {
          cancelAnimationFrame(frame); resizeObserver.disconnect(); visibility.disconnect();
          el.removeEventListener("pointermove",move); el.removeEventListener("pointerleave",reset);
          ringGeometry.dispose(); ringMaterial.dispose(); dotGeometry.dispose(); dotMaterial.dispose();
          renderer.dispose(); renderer.domElement.remove();
        };
      }).catch(() => { /* The static artwork remains available without WebGL. */ });
    };
    observer.observe(el);
    return () => { disposed = true; observer.disconnect(); cleanup?.(); };
  }, []);
  return <div className="expertise-orbit" aria-hidden="true" ref={host}><Image src="/images/expertise-orbit.png" alt="" fill sizes="(max-width: 700px) 180px, 400px" /></div>;
}

