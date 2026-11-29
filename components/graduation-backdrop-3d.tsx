'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { UI_COPY } from '@/lib/guests';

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

function createGraduationBear(scale = 1) {
    const bear = new THREE.Group();
    const furMat = new THREE.MeshPhysicalMaterial({
        color: 0xc89d74,
        roughness: 0.75,
        sheen: 0.25,
    });
    const muzzleMat = new THREE.MeshPhysicalMaterial({
        color: 0xf3e4d0,
        roughness: 0.72,
    });
    const darkMat = new THREE.MeshPhysicalMaterial({
        color: 0x211c17,
        roughness: 0.45,
    });
    const gownMat = new THREE.MeshPhysicalMaterial({
        color: 0x211c17,
        roughness: 0.65,
    });
    const sashMat = new THREE.MeshPhysicalMaterial({
        color: 0xb4532a,
        roughness: 0.55,
    });

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 20), furMat);
    head.position.y = 0.22;
    bear.add(head);

    const earGeo = new THREE.SphereGeometry(0.095, 14, 14);
    const earL = new THREE.Mesh(earGeo, furMat);
    earL.position.set(-0.21, 0.44, 0);
    bear.add(earL);

    const earR = new THREE.Mesh(earGeo, furMat);
    earR.position.set(0.21, 0.44, 0);
    bear.add(earR);

    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), muzzleMat);
    muzzle.scale.set(1.1, 0.85, 0.8);
    muzzle.position.set(0, 0.17, 0.23);
    bear.add(muzzle);

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), darkMat);
    nose.position.set(0, 0.2, 0.31);
    bear.add(nose);

    const eyeGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const eyeL = new THREE.Mesh(eyeGeo, darkMat);
    eyeL.position.set(-0.095, 0.26, 0.25);
    bear.add(eyeL);

    const eyeR = new THREE.Mesh(eyeGeo, darkMat);
    eyeR.position.set(0.095, 0.26, 0.25);
    bear.add(eyeR);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.36, 18), gownMat);
    body.position.y = -0.15;
    bear.add(body);

    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.06), sashMat);
    tie.position.set(0, -0.1, 0.21);
    bear.add(tie);

    const miniCap = createGraduationCap(0.56);
    miniCap.position.set(0, 0.5, 0);
    miniCap.rotation.z = -0.12;
    bear.add(miniCap);

    bear.scale.setScalar(scale);
    return bear;
}

function createGraduationBouquet(scale = 1) {
    const bouquet = new THREE.Group();
    const wrapMat = new THREE.MeshPhysicalMaterial({
        color: 0xeee5d7,
        roughness: 0.7,
    });
    const ribbonMat = new THREE.MeshPhysicalMaterial({
        color: 0xb4532a,
        roughness: 0.52,
    });
    const petalMat = new THREE.MeshPhysicalMaterial({
        color: 0xe8b64c,
        roughness: 0.55,
    });
    const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x4a3525,
        roughness: 0.65,
    });
    const leafMat = new THREE.MeshPhysicalMaterial({
        color: 0x739376,
        roughness: 0.65,
    });

    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.56, 18), wrapMat);
    cone.rotation.x = Math.PI;
    cone.position.y = -0.14;
    bouquet.add(cone);

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.03, 10, 20), ribbonMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = -0.16;
    bouquet.add(band);

    const flowerOffsets: Array<[number, number, number]> = [
        [0, 0.22, 0.04],
        [-0.16, 0.14, 0.06],
        [0.16, 0.14, -0.02],
    ];
    for (const [fx, fy, fz] of flowerOffsets) {
        const flower = new THREE.Group();
        const petalGeo = new THREE.SphereGeometry(0.06, 10, 10);
        petalGeo.scale(1, 1.3, 0.5);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const p = new THREE.Mesh(petalGeo, petalMat);
            p.position.set(Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0);
            p.rotation.z = a - Math.PI / 2;
            flower.add(p);
        }
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), coreMat);
        core.position.z = 0.02;
        flower.add(core);
        flower.position.set(fx, fy, fz);
        bouquet.add(flower);
    }

    const leafGeo = new THREE.SphereGeometry(0.09, 10, 10);
    leafGeo.scale(0.6, 1.4, 0.35);
    const leafL = new THREE.Mesh(leafGeo, leafMat);
    leafL.position.set(-0.22, 0.06, 0);
    leafL.rotation.z = 0.6;
    bouquet.add(leafL);

    const leafR = new THREE.Mesh(leafGeo, leafMat);
    leafR.position.set(0.22, 0.06, 0);
    leafR.rotation.z = -0.6;
    bouquet.add(leafR);

    bouquet.scale.setScalar(scale);
    return bouquet;
}

function createLaurelWreath(scale = 1) {
    const wreath = new THREE.Group();
    const goldMat = new THREE.MeshPhysicalMaterial({
        color: 0xd49b4b,
        roughness: 0.42,
        metalness: 0.15,
    });
    const leafGeo = new THREE.SphereGeometry(0.068, 10, 10);
    leafGeo.scale(0.55, 1.35, 0.35);

    const count = 14;
    for (let i = 0; i < count; i++) {
        const t = (i / (count - 1)) * Math.PI * 0.78 + Math.PI * 0.11;
        const r = 0.34;

        const leafL = new THREE.Mesh(leafGeo, goldMat);
        leafL.position.set(-Math.sin(t) * r, -Math.cos(t) * r, 0);
        leafL.rotation.z = -t + 0.35;
        wreath.add(leafL);

        const leafR = new THREE.Mesh(leafGeo, goldMat);
        leafR.position.set(Math.sin(t) * r, -Math.cos(t) * r, 0);
        leafR.rotation.z = t - 0.35;
        wreath.add(leafR);
    }

    const tie = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 12, 12),
        new THREE.MeshPhysicalMaterial({ color: 0xb4532a, roughness: 0.5 }),
    );
    tie.position.set(0, -0.35, 0.02);
    wreath.add(tie);

    wreath.scale.setScalar(scale);
    return wreath;
}

function createGraduationSash(label: string, scale = 1) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#B4532A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#D49B4B';
    ctx.fillRect(0, 12, canvas.width, 6);
    ctx.fillRect(0, canvas.height - 18, canvas.width, 6);

    ctx.fillStyle = '#F7F2EA';
    ctx.font = '700 32px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 256, 65);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;

    const sashMat = new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.58,
        sheen: 0.25,
    });
    const edgeMat = new THREE.MeshPhysicalMaterial({
        color: 0x913f1d,
        roughness: 0.6,
    });

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.34, 0.045), [
        edgeMat,
        edgeMat,
        edgeMat,
        edgeMat,
        sashMat,
        sashMat,
    ]);
    mesh.rotation.z = -0.38;
    mesh.scale.setScalar(scale);
    return { mesh, tex };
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
        camera.position.z = 10.2;

        const hemi = new THREE.HemisphereLight(0xfffaf3, 0xd8cbb8, 1.5);
        scene.add(hemi);

        const key = new THREE.DirectionalLight(0xfff7ec, 1.35);
        key.position.set(-4, 5, 6);
        scene.add(key);

        const rim = new THREE.DirectionalLight(0xe08a5c, 0.55);
        rim.position.set(5, -3, 4);
        scene.add(rim);

        const world = new THREE.Group();
        scene.add(world);

        const school = UI_COPY.mt.replace(/\s*\|\s*/, '').split(' ')[0] || '';
        const name =
            UI_COPY.cp
                .replace(/[^A-ZÀ-Ỹa-zà-ỹ\s]/g, '')
                .trim()
                .split(/\s+/)
                .pop()
                ?.toUpperCase() ?? '';
        const customSashTop = createGraduationSash(`${name} · ${school}`, 0.85);
        const customSashBottom = createGraduationSash(`${name} · ${school}`, 0.96);

        const props: Array<{
            obj: THREE.Object3D;
            base: [number, number, number];
            speed: number;
            phase: number;
            spin: [number, number, number];
        }> = [
            {
                obj: createGraduationBear(0.98),
                base: [-6.1, 2.3, -0.7],
                speed: 0.9,
                phase: 0.3,
                spin: [0.06, 0.25, 0.05],
            },
            {
                obj: createGraduationBear(0.84),
                base: [6.4, -0.2, -1.2],
                speed: 0.95,
                phase: 2.4,
                spin: [0.05, -0.22, 0.04],
            },
            {
                obj: createGraduationBouquet(0.98),
                base: [6.1, 2.3, -0.7],
                speed: 0.85,
                phase: 1.7,
                spin: [0.08, -0.22, 0.07],
            },
            {
                obj: createGraduationBouquet(0.82),
                base: [-6.4, -0.1, -1.3],
                speed: 0.92,
                phase: 3.1,
                spin: [0.07, 0.2, -0.05],
            },
            {
                obj: createLaurelWreath(1.08),
                base: [-5.8, -2.3, -0.9],
                speed: 0.95,
                phase: 2.8,
                spin: [0.08, 0.24, -0.06],
            },
            {
                obj: createLaurelWreath(0.88),
                base: [3.6, 3.0, -1.8],
                speed: 0.88,
                phase: 0.8,
                spin: [-0.07, 0.2, 0.08],
            },
            {
                obj: customSashBottom.mesh,
                base: [5.9, -2.2, -0.8],
                speed: 0.8,
                phase: 4.0,
                spin: [0.06, 0.18, 0.05],
            },
            {
                obj: customSashTop.mesh,
                base: [-3.6, -3.0, -1.9],
                speed: 0.84,
                phase: 1.5,
                spin: [-0.05, -0.16, 0.04],
            },
            {
                obj: createGraduationCap(0.95),
                base: [-3.4, 2.9, -1.5],
                speed: 1.0,
                phase: 0.9,
                spin: [0.14, 0.26, 0.08],
            },
            {
                obj: createGraduationCap(0.82),
                base: [7.1, 0.9, -1.6],
                speed: 1.08,
                phase: 2.9,
                spin: [0.12, -0.24, 0.09],
            },
            {
                obj: createDiplomaScroll(0.92),
                base: [1.9, 2.9, -1.7],
                speed: 0.9,
                phase: 2.2,
                spin: [0.16, 0.2, -0.14],
            },
            {
                obj: createDiplomaScroll(0.84),
                base: [-7.0, 0.9, -1.6],
                speed: 0.96,
                phase: 1.1,
                spin: [-0.14, 0.18, 0.16],
            },
            {
                obj: createGraduationCap(0.8),
                base: [2.4, -2.9, -1.7],
                speed: 1.05,
                phase: 3.5,
                spin: [0.1, -0.24, 0.1],
            },
            {
                obj: createDiplomaScroll(0.8),
                base: [-1.8, -2.8, -1.8],
                speed: 0.92,
                phase: 4.4,
                spin: [0.12, 0.22, -0.12],
            },
        ];

        for (const p of props) {
            p.obj.position.set(...p.base);
            world.add(p.obj);
        }

        const COUNT = 210;
        const pos = new Float32Array(COUNT * 3);
        const col = new Float32Array(COUNT * 3);
        const palette = [
            new THREE.Color(0xb4532a),
            new THREE.Color(0xd49b4b),
            new THREE.Color(0x665c51),
            new THREE.Color(0x211c17),
        ];
        for (let i = 0; i < COUNT; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 9.5;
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
            const spread = w < 768 ? 0.48 : 1;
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
                const spread = window.innerWidth < 768 ? 0.48 : 1;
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
            customSashTop.tex.dispose();
            customSashBottom.tex.dispose();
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
