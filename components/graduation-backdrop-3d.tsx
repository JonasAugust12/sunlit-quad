'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPixelatedPass } from 'three/examples/jsm/postprocessing/RenderPixelatedPass.js';
import { UI_COPY } from '@/lib/guests';

function createSunsetSkyTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 4;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, '#231c3d');
        grad.addColorStop(0.28, '#4a3568');
        grad.addColorStop(0.56, '#8b527a');
        grad.addColorStop(0.8, '#d98468');
        grad.addColorStop(1, '#f3cca2');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

function createVoxelCap(scale = 1) {
    const cap = new THREE.Group();
    const darkMat = new THREE.MeshStandardMaterial({
        color: 0x241e29,
        roughness: 0.78,
        flatShading: true,
    });
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf0b84d,
        roughness: 0.55,
        flatShading: true,
    });

    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.42), darkMat);
    crown.position.y = -0.06;
    cap.add(crown);

    const board = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.72), darkMat);
    board.position.y = 0.07;
    board.rotation.y = Math.PI / 4;
    cap.add(board);

    const button = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.09), goldMat);
    button.position.y = 0.12;
    cap.add(button);

    const cord = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 0.04), goldMat);
    cord.position.set(0.3, -0.04, 0.28);
    cord.rotation.z = -0.2;
    cap.add(cord);

    const tassel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.1), goldMat);
    tassel.position.set(0.34, -0.24, 0.28);
    cap.add(tassel);

    cap.scale.setScalar(scale);
    return cap;
}

function createVoxelDiploma(scale = 1) {
    const scroll = new THREE.Group();
    const paperMat = new THREE.MeshStandardMaterial({
        color: 0xf7ebd7,
        roughness: 0.75,
        flatShading: true,
    });
    const ribbonMat = new THREE.MeshStandardMaterial({
        color: 0xc94a38,
        roughness: 0.6,
        flatShading: true,
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.2, 0.2), paperMat);
    scroll.add(body);

    const band = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.24), ribbonMat);
    scroll.add(band);

    const tieL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.06), ribbonMat);
    tieL.position.set(-0.04, -0.16, 0.08);
    tieL.rotation.z = 0.35;
    scroll.add(tieL);

    const tieR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.06), ribbonMat);
    tieR.position.set(0.04, -0.16, 0.08);
    tieR.rotation.z = -0.35;
    scroll.add(tieR);

    scroll.scale.setScalar(scale);
    return scroll;
}

function createVoxelBookStack(scale = 1) {
    const stack = new THREE.Group();
    const pageMat = new THREE.MeshStandardMaterial({
        color: 0xf5ead8,
        roughness: 0.8,
        flatShading: true,
    });
    const colors = [0x4c7c72, 0xc75c46, 0x5c5385];
    const sizes: [number, number, number][] = [
        [0.64, 0.13, 0.48],
        [0.56, 0.12, 0.44],
        [0.5, 0.11, 0.4],
    ];
    const offsets = [0, 0.13, 0.25];
    const rotations = [0.06, -0.12, 0.18];

    sizes.forEach(([w, h, d], idx) => {
        const book = new THREE.Group();
        const coverMat = new THREE.MeshStandardMaterial({
            color: colors[idx],
            roughness: 0.72,
            flatShading: true,
        });
        const cover = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), coverMat);
        book.add(cover);

        const pages = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, h - 0.03, d - 0.06), pageMat);
        pages.position.x = 0.03;
        book.add(pages);

        book.position.y = offsets[idx] - 0.1;
        book.rotation.y = rotations[idx];
        stack.add(book);
    });

    stack.scale.setScalar(scale);
    return stack;
}

function createVoxelCoffeeMug(scale = 1) {
    const mug = new THREE.Group();
    const ceramicMat = new THREE.MeshStandardMaterial({
        color: 0xf4e4d1,
        roughness: 0.65,
        flatShading: true,
    });
    const coffeeMat = new THREE.MeshStandardMaterial({
        color: 0x3b261d,
        roughness: 0.5,
        flatShading: true,
    });
    const steamMat = new THREE.MeshStandardMaterial({
        color: 0xfff5ea,
        roughness: 0.85,
        transparent: true,
        opacity: 0.82,
        flatShading: true,
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.36), ceramicMat);
    mug.add(body);

    const coffee = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.28), coffeeMat);
    coffee.position.y = 0.18;
    mug.add(coffee);

    const handleTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.08), ceramicMat);
    handleTop.position.set(0.22, 0.1, 0);
    mug.add(handleTop);

    const handleSide = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.08), ceramicMat);
    handleSide.position.set(0.26, 0.0, 0);
    mug.add(handleSide);

    const handleBot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.08), ceramicMat);
    handleBot.position.set(0.22, -0.1, 0);
    mug.add(handleBot);

    const steamPuffs: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
        const puff = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), steamMat);
        puff.position.set((i - 1) * 0.08, 0.3 + i * 0.12, 0);
        mug.add(puff);
        steamPuffs.push(puff);
    }

    mug.scale.setScalar(scale);
    return { group: mug, steamPuffs };
}

function createVoxelBear(scale = 1) {
    const bear = new THREE.Group();
    const furMat = new THREE.MeshStandardMaterial({
        color: 0xc99668,
        roughness: 0.78,
        flatShading: true,
    });
    const muzzleMat = new THREE.MeshStandardMaterial({
        color: 0xf5e2cb,
        roughness: 0.75,
        flatShading: true,
    });
    const darkMat = new THREE.MeshStandardMaterial({
        color: 0x241e29,
        roughness: 0.6,
        flatShading: true,
    });
    const sashMat = new THREE.MeshStandardMaterial({
        color: 0xc94a38,
        roughness: 0.65,
        flatShading: true,
    });
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf0b84d,
        roughness: 0.55,
        flatShading: true,
    });

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.38), furMat);
    head.position.y = 0.22;
    bear.add(head);

    const earL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.12), furMat);
    earL.position.set(-0.2, 0.42, 0);
    bear.add(earL);

    const earR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.12), furMat);
    earR.position.set(0.2, 0.42, 0);
    bear.add(earR);

    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.1), muzzleMat);
    muzzle.position.set(0, 0.16, 0.21);
    bear.add(muzzle);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.06), darkMat);
    nose.position.set(0, 0.19, 0.26);
    bear.add(nose);

    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.04), darkMat);
    eyeL.position.set(-0.1, 0.25, 0.2);
    bear.add(eyeL);

    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.04), darkMat);
    eyeR.position.set(0.1, 0.25, 0.2);
    bear.add(eyeR);

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.3), darkMat);
    body.position.y = -0.14;
    bear.add(body);

    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.36, 0.32), sashMat);
    sash.position.set(0.04, -0.14, 0.01);
    sash.rotation.z = -0.3;
    bear.add(sash);

    const capBoard = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.38), darkMat);
    capBoard.position.set(0, 0.43, 0);
    capBoard.rotation.y = Math.PI / 4;
    bear.add(capBoard);

    const tassel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.06), goldMat);
    tassel.position.set(0.18, 0.34, 0.14);
    bear.add(tassel);

    bear.scale.setScalar(scale);
    return bear;
}

function createVoxelSash(scale = 1) {
    const sash = new THREE.Group();
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = '#c94a38';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = '#f0b84d';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#fff5ea';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(UI_COPY.ht, 0, 0);
        ctx.restore();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;

    const frontMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.65,
        flatShading: true,
    });
    const backMat = new THREE.MeshStandardMaterial({
        color: 0xa3392a,
        roughness: 0.7,
        flatShading: true,
    });

    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.96, 0.04), [
        backMat,
        backMat,
        backMat,
        backMat,
        frontMat,
        backMat,
    ]);
    ribbon.rotation.z = -0.35;
    sash.add(ribbon);

    sash.scale.setScalar(scale);
    return { group: sash, tex };
}

function createVoxelSparkle(scale = 1) {
    const sparkle = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffe082,
        emissive: 0xffb347,
        emissiveIntensity: 0.4,
        roughness: 0.4,
        flatShading: true,
    });

    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.08), goldMat);
    sparkle.add(vBar);

    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.08), goldMat);
    sparkle.add(hBar);

    sparkle.scale.setScalar(scale);
    return sparkle;
}

function createVoxelCloud(scale = 1) {
    const cloud = new THREE.Group();
    const cloudMat = new THREE.MeshStandardMaterial({
        color: 0xf4c9b8,
        emissive: 0x5c3d5e,
        emissiveIntensity: 0.18,
        roughness: 0.9,
        flatShading: true,
    });

    const blocks: [number, number, number, number, number, number][] = [
        [0, 0, 0, 1.1, 0.36, 0.48],
        [-0.42, 0.14, 0.04, 0.6, 0.34, 0.42],
        [0.4, 0.1, -0.04, 0.66, 0.3, 0.42],
        [0.05, 0.24, 0, 0.56, 0.26, 0.38],
    ];

    blocks.forEach(([x, y, z, w, h, d]) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cloudMat);
        mesh.position.set(x, y, z);
        cloud.add(mesh);
    });

    cloud.scale.setScalar(scale);
    return cloud;
}

export function GraduationBackdrop3D() {
    const mountRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isMobile = window.innerWidth < 768;

        const scene = new THREE.Scene();
        const skyTex = createSunsetSkyTexture();
        scene.background = skyTex;

        const camera = new THREE.PerspectiveCamera(
            42,
            window.innerWidth / window.innerHeight,
            0.1,
            100,
        );
        camera.position.set(0, 0.15, 7.6);

        const renderer = new THREE.WebGLRenderer({
            antialias: false,
            powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        container.appendChild(renderer.domElement);

        const composer = new EffectComposer(renderer);
        const pixelSize = isMobile ? 3 : 4;
        const pixelPass = new RenderPixelatedPass(pixelSize, scene, camera, {
            normalEdgeStrength: 0.35,
            depthEdgeStrength: 0.45,
        });
        composer.addPass(pixelPass);
        const outputPass = new OutputPass();
        composer.addPass(outputPass);

        scene.add(new THREE.AmbientLight(0xffe1c7, 1.15));
        scene.add(new THREE.HemisphereLight(0xd2a8e6, 0x3b2a4a, 0.95));

        const sunLight = new THREE.DirectionalLight(0xffb478, 1.75);
        sunLight.position.set(5, 4, 5);
        scene.add(sunLight);

        const twilightRim = new THREE.DirectionalLight(0x92a8ff, 0.7);
        twilightRim.position.set(-5, 3, -3);
        scene.add(twilightRim);

        const worldGroup = new THREE.Group();
        scene.add(worldGroup);

        const sashTop = createVoxelSash(isMobile ? 0.62 : 0.85);
        const sashBot = createVoxelSash(isMobile ? 0.58 : 0.8);
        const mugA = createVoxelCoffeeMug(isMobile ? 0.58 : 0.82);
        const mugB = createVoxelCoffeeMug(isMobile ? 0.52 : 0.74);

        const propDefs = [
            {
                mesh: createVoxelCap(isMobile ? 0.68 : 0.92),
                pos: [-3.9, 2.2, -1.6] as [number, number, number],
                rot: [0.22, -0.4, 0.12] as [number, number, number],
                speed: 0.42,
            },
            {
                mesh: createVoxelBear(isMobile ? 0.66 : 0.92),
                pos: [4.1, 1.9, -1.8] as [number, number, number],
                rot: [0.08, -0.35, -0.06] as [number, number, number],
                speed: 0.48,
            },
            {
                mesh: createVoxelBookStack(isMobile ? 0.64 : 0.88),
                pos: [-4.4, 0.1, -2.0] as [number, number, number],
                rot: [0.18, 0.5, -0.08] as [number, number, number],
                speed: 0.38,
            },
            {
                mesh: mugA.group,
                pos: [4.5, -0.2, -1.9] as [number, number, number],
                rot: [0.16, -0.55, 0.05] as [number, number, number],
                speed: 0.45,
            },
            {
                mesh: createVoxelDiploma(isMobile ? 0.64 : 0.88),
                pos: [-3.6, -2.0, -1.8] as [number, number, number],
                rot: [-0.15, 0.45, 0.28] as [number, number, number],
                speed: 0.5,
            },
            {
                mesh: sashTop.group,
                pos: [3.7, -2.0, -1.7] as [number, number, number],
                rot: [0.1, -0.25, -0.15] as [number, number, number],
                speed: 0.44,
            },
            {
                mesh: createVoxelCap(isMobile ? 0.55 : 0.78),
                pos: [1.9, 2.7, -3.2] as [number, number, number],
                rot: [0.2, 0.3, -0.1] as [number, number, number],
                speed: 0.36,
            },
            {
                mesh: createVoxelBookStack(isMobile ? 0.55 : 0.78),
                pos: [-1.8, -2.6, -3.0] as [number, number, number],
                rot: [0.14, -0.4, 0.12] as [number, number, number],
                speed: 0.4,
            },
            {
                mesh: createVoxelBear(isMobile ? 0.56 : 0.82),
                pos: [-5.8, -1.1, -2.8] as [number, number, number],
                rot: [0.06, 0.45, 0.05] as [number, number, number],
                speed: 0.39,
            },
            {
                mesh: createVoxelDiploma(isMobile ? 0.56 : 0.8),
                pos: [5.9, 0.8, -2.9] as [number, number, number],
                rot: [0.22, -0.5, -0.2] as [number, number, number],
                speed: 0.46,
            },
            {
                mesh: sashBot.group,
                pos: [-5.6, 1.5, -3.1] as [number, number, number],
                rot: [-0.08, 0.35, 0.15] as [number, number, number],
                speed: 0.43,
            },
            {
                mesh: mugB.group,
                pos: [2.1, -2.7, -3.1] as [number, number, number],
                rot: [0.2, 0.4, -0.06] as [number, number, number],
                speed: 0.41,
            },
            {
                mesh: createVoxelSparkle(isMobile ? 0.6 : 0.8),
                pos: [-2.4, 2.5, -2.6] as [number, number, number],
                rot: [0, 0.2, 0] as [number, number, number],
                speed: 0.65,
            },
            {
                mesh: createVoxelSparkle(isMobile ? 0.55 : 0.75),
                pos: [2.6, 2.2, -2.5] as [number, number, number],
                rot: [0, -0.3, 0.15] as [number, number, number],
                speed: 0.6,
            },
        ];

        const props = propDefs.map((p, idx) => {
            p.mesh.position.set(...p.pos);
            p.mesh.rotation.set(...p.rot);
            worldGroup.add(p.mesh);
            return {
                mesh: p.mesh,
                basePos: new THREE.Vector3(...p.pos),
                baseRot: new THREE.Euler(...p.rot),
                speed: p.speed,
                phase: idx * 0.9,
            };
        });

        const cloudDefs = [
            { pos: [-5.5, 2.9, -5.8], scale: 1.15, speed: 0.14 },
            { pos: [0.4, 3.3, -6.5], scale: 1.3, speed: 0.1 },
            { pos: [5.4, 2.5, -5.4], scale: 1.05, speed: 0.16 },
            { pos: [-3.2, -2.9, -6.0], scale: 1.1, speed: 0.12 },
            { pos: [4.2, -3.1, -6.2], scale: 1.2, speed: 0.13 },
        ];
        const clouds = cloudDefs.map((c) => {
            const mesh = createVoxelCloud(c.scale);
            mesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
            worldGroup.add(mesh);
            return { mesh, speed: c.speed, baseY: c.pos[1] };
        });

        const starGeo = new THREE.BoxGeometry(0.06, 0.06, 0.06);
        const starMat = new THREE.MeshBasicMaterial({ color: 0xfff3d6 });
        const stars: { mesh: THREE.Mesh; phase: number; speed: number }[] = [];
        for (let i = 0; i < 64; i++) {
            const star = new THREE.Mesh(starGeo, starMat);
            star.position.set(
                (Math.random() - 0.5) * 18,
                1.0 + Math.random() * 4.5,
                -4.5 - Math.random() * 4.5,
            );
            worldGroup.add(star);
            stars.push({
                mesh: star,
                phase: Math.random() * Math.PI * 2,
                speed: 1.4 + Math.random() * 2.2,
            });
        }

        const fireflyGeo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
        const fireflyColors = [0xffd27d, 0xff9e7d, 0xe4b8ff];
        const fireflyMats = fireflyColors.map(
            (color) =>
                new THREE.MeshBasicMaterial({
                    color,
                }),
        );
        const fireflies: {
            mesh: THREE.Mesh;
            baseX: number;
            baseY: number;
            speed: number;
            phase: number;
        }[] = [];
        for (let i = 0; i < 72; i++) {
            const ff = new THREE.Mesh(fireflyGeo, fireflyMats[i % fireflyMats.length]);
            const bx = (Math.random() - 0.5) * 14;
            const by = (Math.random() - 0.5) * 8;
            ff.position.set(bx, by, -1.2 - Math.random() * 3.8);
            worldGroup.add(ff);
            fireflies.push({
                mesh: ff,
                baseX: bx,
                baseY: by,
                speed: 0.35 + Math.random() * 0.45,
                phase: Math.random() * Math.PI * 2,
            });
        }

        let targetMouseX = 0;
        let targetMouseY = 0;
        let currentMouseX = 0;
        let currentMouseY = 0;

        let isDragging = false;
        let lastPointerX = 0;
        let lastPointerY = 0;
        let targetDragYaw = 0;
        let targetDragPitch = 0;
        let currentDragYaw = 0;
        let currentDragPitch = 0;

        const onPointerMove = (e: PointerEvent) => {
            targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
            if (!isDragging) return;
            const dx = e.clientX - lastPointerX;
            const dy = e.clientY - lastPointerY;
            lastPointerX = e.clientX;
            lastPointerY = e.clientY;
            targetDragYaw = THREE.MathUtils.clamp(targetDragYaw + dx * 0.0035, -0.45, 0.45);
            targetDragPitch = THREE.MathUtils.clamp(targetDragPitch + dy * 0.0025, -0.28, 0.28);
        };

        const onPointerDown = (e: PointerEvent) => {
            const el = e.target as HTMLElement | null;
            if (el?.closest('button, a, input, [role="dialog"], .sm-card')) return;
            isDragging = true;
            lastPointerX = e.clientX;
            lastPointerY = e.clientY;
        };

        const onPointerUp = () => {
            isDragging = false;
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerdown', onPointerDown, { passive: true });
        window.addEventListener('pointerup', onPointerUp, { passive: true });

        const onResize = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
            composer.setSize(w, h);
            pixelPass.setPixelSize(w < 768 ? 3 : 4);
        };
        window.addEventListener('resize', onResize);

        let raf = 0;
        const clock = new THREE.Clock();

        const animate = () => {
            raf = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            currentMouseX += (targetMouseX - currentMouseX) * 0.045;
            currentMouseY += (targetMouseY - currentMouseY) * 0.045;

            if (!isDragging) {
                targetDragYaw *= 0.96;
                targetDragPitch *= 0.96;
            }
            currentDragYaw += (targetDragYaw - currentDragYaw) * 0.08;
            currentDragPitch += (targetDragPitch - currentDragPitch) * 0.08;

            camera.position.x = currentMouseX * 0.45;
            camera.position.y = 0.15 - currentMouseY * 0.28;
            camera.lookAt(0, 0, -1.5);

            worldGroup.rotation.y = currentDragYaw + currentMouseX * 0.06;
            worldGroup.rotation.x = currentDragPitch - currentMouseY * 0.04;

            if (!reduced) {
                props.forEach((p) => {
                    p.mesh.position.y = p.basePos.y + Math.sin(t * p.speed + p.phase) * 0.2;
                    p.mesh.position.x = p.basePos.x + Math.cos(t * p.speed * 0.65 + p.phase) * 0.08;
                    p.mesh.rotation.y = p.baseRot.y + Math.sin(t * 0.45 + p.phase) * 0.26;
                    p.mesh.rotation.z = p.baseRot.z + Math.cos(t * 0.35 + p.phase) * 0.08;
                });

                [mugA, mugB].forEach((m, mIdx) => {
                    m.steamPuffs.forEach((puff, pIdx) => {
                        const cycle = (t * 0.7 + pIdx * 0.33 + mIdx * 0.5) % 1;
                        puff.position.y = 0.26 + cycle * 0.42;
                        puff.position.x = (pIdx - 1) * 0.06 + Math.sin(t * 2 + pIdx) * 0.04;
                        puff.scale.setScalar(1 - cycle * 0.55);
                    });
                });

                clouds.forEach((c, idx) => {
                    c.mesh.position.x += c.speed * 0.012;
                    if (c.mesh.position.x > 10.5) c.mesh.position.x = -10.5;
                    c.mesh.position.y = c.baseY + Math.sin(t * 0.35 + idx) * 0.1;
                });

                stars.forEach((s) => {
                    const pulse = 0.55 + 0.55 * Math.sin(t * s.speed + s.phase);
                    s.mesh.scale.setScalar(pulse);
                });

                fireflies.forEach((f) => {
                    f.mesh.position.y = f.baseY + ((t * f.speed * 0.35 + f.phase) % 2.4) - 1.2;
                    f.mesh.position.x = f.baseX + Math.sin(t * f.speed + f.phase) * 0.25;
                });
            }

            composer.render();
        };
        animate();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('resize', onResize);

            skyTex.dispose();
            sashTop.tex.dispose();
            sashBot.tex.dispose();
            starGeo.dispose();
            starMat.dispose();
            fireflyGeo.dispose();
            fireflyMats.forEach((m) => m.dispose());

            worldGroup.traverse((obj) => {
                if (obj instanceof THREE.Mesh) {
                    obj.geometry.dispose();
                    if (Array.isArray(obj.material)) {
                        obj.material.forEach((m) => m.dispose());
                    } else {
                        obj.material.dispose();
                    }
                }
            });

            pixelPass.dispose();
            outputPass.dispose();
            composer.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            aria-hidden="true"
        />
    );
}
