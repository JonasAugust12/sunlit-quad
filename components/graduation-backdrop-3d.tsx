'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createGraduationCap(scale = 1) {
    const cap = new THREE.Group();
    const espressoMat = new THREE.MeshPhysicalMaterial({
        color: 0x211c17,
        roughness: 0.65,
        metalness: 0,
        sheen: 0.18,
        sheenColor: new THREE.Color(0xf7f2ea),
    });
    const terracottaMat = new THREE.MeshPhysicalMaterial({
        color: 0xb4532a,
        roughness: 0.55,
        metalness: 0,
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
        color: 0xd49b4b,
        roughness: 0.45,
        metalness: 0.12,
    });

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.2, 20), espressoMat);
    crown.position.y = -0.06;
    cap.add(crown);

    const board = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.055, 0.68), espressoMat);
    board.position.y = 0.06;
    board.rotation.y = Math.PI / 4;
    cap.add(board);

    const button = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), brassMat);
    button.position.y = 0.095;
    cap.add(button);

    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.34, 8), terracottaMat);
    cord.position.set(0.28, -0.05, 0.28);
    cord.rotation.z = -0.22;
    cap.add(cord);

    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.14, 12), terracottaMat);
    tassel.position.set(0.32, -0.22, 0.28);
    cap.add(tassel);

    cap.scale.setScalar(scale);
    return cap;
}

function createDiplomaScroll(scale = 1) {
    const scroll = new THREE.Group();
    const sandMat = new THREE.MeshPhysicalMaterial({
        color: 0xeee5d7,
        roughness: 0.68,
        sheen: 0.15,
    });
    const ribbonMat = new THREE.MeshPhysicalMaterial({
        color: 0xb4532a,
        roughness: 0.55,
    });

    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.72, 18), sandMat);
    tube.rotation.z = Math.PI / 2;
    scroll.add(tube);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.12, 18), ribbonMat);
    band.rotation.z = Math.PI / 2;
    scroll.add(band);

    scroll.scale.setScalar(scale);
    return scroll;
}

export function GraduationBackdrop3D() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        let noMotion = mq.matches;
        const onMq = (e: MediaQueryListEvent) => {
            noMotion = e.matches;
        };
        mq.addEventListener('change', onMq);

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            mq.removeEventListener('change', onMq);
            return;
        }

        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            42,
            container.clientWidth / Math.max(1, container.clientHeight),
            0.1,
            50,
        );
        camera.position.z = 9.5;

        const hemi = new THREE.HemisphereLight(0xfffaf3, 0xd8cbb8, 1.45);
        scene.add(hemi);

        const key = new THREE.DirectionalLight(0xfff7ec, 1.35);
        key.position.set(-4, 5, 6);
        scene.add(key);

        const rim = new THREE.DirectionalLight(0xe08a5c, 0.55);
        rim.position.set(5, -3, 4);
        scene.add(rim);

        const world = new THREE.Group();
        scene.add(world);

        const props: Array<{
            obj: THREE.Object3D;
            base: [number, number, number];
            speed: number;
            phase: number;
            spin: [number, number, number];
        }> = [
            {
                obj: createGraduationCap(0.95),
                base: [-5.1, 2.2, -1.2],
                speed: 0.85,
                phase: 0.2,
                spin: [0.12, 0.28, 0.08],
            },
            {
                obj: createGraduationCap(0.8),
                base: [5.1, -2.1, -1.3],
                speed: 0.95,
                phase: 2.1,
                spin: [0.1, -0.25, 0.1],
            },
            {
                obj: createDiplomaScroll(0.95),
                base: [4.9, 2.0, -1.0],
                speed: 0.8,
                phase: 1.4,
                spin: [0.18, 0.22, -0.15],
            },
            {
                obj: createDiplomaScroll(0.82),
                base: [-4.9, -2.0, -1.1],
                speed: 1.0,
                phase: 3.3,
                spin: [-0.14, 0.18, 0.2],
            },
        ];

        for (const p of props) {
            p.obj.position.set(...p.base);
            world.add(p.obj);
        }

        const COUNT = 110;
        const pos = new Float32Array(COUNT * 3);
        const col = new Float32Array(COUNT * 3);
        const palette = [
            new THREE.Color(0xb4532a),
            new THREE.Color(0xd49b4b),
            new THREE.Color(0x665c51),
            new THREE.Color(0x211c17),
        ];
        for (let i = 0; i < COUNT; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 14;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
            pos[i * 3 + 2] = -2 - Math.random() * 4;
            const c = palette[i % palette.length];
            col[i * 3] = c.r;
            col[i * 3 + 1] = c.g;
            col[i * 3 + 2] = c.b;
        }
        const ptGeo = new THREE.BufferGeometry();
        ptGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        ptGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const ptMat = new THREE.PointsMaterial({
            size: 0.085,
            vertexColors: true,
            transparent: true,
            opacity: 0.45,
        });
        const points = new THREE.Points(ptGeo, ptMat);
        world.add(points);

        const pointer = { x: 0, y: 0 };
        const onMove = (e: PointerEvent) => {
            pointer.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
            pointer.y = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        };
        window.addEventListener('pointermove', onMove, { passive: true });

        const onResize = () => {
            if (!container) return;
            const w = container.clientWidth;
            const h = Math.max(1, container.clientHeight);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
            const spread = w < 768 ? 0.52 : 1;
            props.forEach((p) => {
                p.obj.position.x = p.base[0] * spread;
            });
        };
        onResize();
        window.addEventListener('resize', onResize, { passive: true });

        let last = performance.now();
        let elapsed = 0;
        let raf = 0;

        const animate = (now: number) => {
            raf = requestAnimationFrame(animate);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;

            if (!noMotion) {
                elapsed += dt;
                const spread = window.innerWidth < 768 ? 0.52 : 1;
                for (const p of props) {
                    p.obj.position.x =
                        p.base[0] * spread + Math.sin(elapsed * 0.45 + p.phase) * 0.12;
                    p.obj.position.y = p.base[1] + Math.sin(elapsed * p.speed + p.phase) * 0.2;
                    p.obj.rotation.x += p.spin[0] * dt;
                    p.obj.rotation.y += p.spin[1] * dt;
                    p.obj.rotation.z += p.spin[2] * dt;
                }
                points.rotation.y = elapsed * 0.02;
                world.rotation.y += (pointer.x * 0.06 - world.rotation.y) * 0.05;
                world.rotation.x += (-pointer.y * 0.04 - world.rotation.x) * 0.05;
            }

            renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(raf);
            mq.removeEventListener('change', onMq);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('resize', onResize);
            ptGeo.dispose();
            ptMat.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div ref={mountRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
    );
}
