'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPixelatedPass } from 'three/examples/jsm/postprocessing/RenderPixelatedPass.js';
import {
    createAcademicBooks,
    createAuditoriumDoors,
    createBubbleOrb,
    createCloudCluster,
    createDaySkyTexture,
    createDiplomaRoll,
    createFacadeTileTexture,
    createFacadeTitleTexture,
    createGradBalloon,
    createGradBear,
    createGradBouquet,
    createGradCap,
    createGradStudent,
    createGroundTexture,
    createHcmusCampusGroup,
    createHcmusSignTexture,
    createItCodeBadge,
} from '@/lib/pixel-world-builders';

type SceneMode = 'desktop' | 'tablet' | 'mobile';

function getSceneMode(width: number): SceneMode {
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
}

export function GraduationBackdrop3D() {
    const mountRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let mode: SceneMode = getSceneMode(window.innerWidth);

        const scene = new THREE.Scene();
        const skyTex = createDaySkyTexture();
        scene.background = skyTex;
        scene.fog = new THREE.Fog(0xb6e1fb, 14, 28);

        const camera = new THREE.PerspectiveCamera(
            40,
            window.innerWidth / window.innerHeight,
            0.1,
            60,
        );

        const renderer = new THREE.WebGLRenderer({
            antialias: false,
            powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, mode === 'mobile' ? 1.25 : 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.06;
        renderer.shadowMap.enabled = mode === 'desktop';
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(renderer.domElement);

        const composer = new EffectComposer(renderer);
        const pixelPass = new RenderPixelatedPass(mode === 'mobile' ? 2 : 3, scene, camera, {
            normalEdgeStrength: 0.25,
            depthEdgeStrength: 0.35,
        });
        composer.addPass(pixelPass);
        const outputPass = new OutputPass();
        composer.addPass(outputPass);

        scene.add(new THREE.AmbientLight(0xfff5e4, 1.05));
        scene.add(new THREE.HemisphereLight(0xbbe2ff, 0x5c6b4d, 0.85));

        const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.85);
        sunLight.position.set(7, 10, 7);
        sunLight.castShadow = mode === 'desktop';
        sunLight.shadow.mapSize.set(1024, 1024);
        sunLight.shadow.camera.near = 1;
        sunLight.shadow.camera.far = 28;
        sunLight.shadow.camera.left = -9;
        sunLight.shadow.camera.right = 9;
        sunLight.shadow.camera.top = 7;
        sunLight.shadow.camera.bottom = -4;
        sunLight.shadow.bias = -0.0005;
        scene.add(sunLight);

        const fillLight = new THREE.DirectionalLight(0x8ec5ff, 0.55);
        fillLight.position.set(-7, 4, 4);
        scene.add(fillLight);

        const worldGroup = new THREE.Group();
        scene.add(worldGroup);

        const facadeTileTex = createFacadeTileTexture();
        const facadeTitleTex = createFacadeTitleTexture();
        const hcmusSignTex = createHcmusSignTexture();
        const groundTex = createGroundTexture();

        const { campus, signGroup, trees } = createHcmusCampusGroup({
            facadeTileTex,
            facadeTitleTex,
            hcmusSignTex,
            groundTex,
        });
        worldGroup.add(campus);

        const clouds = [
            { mesh: createCloudCluster(1.2), baseX: -6.5, y: 4.5, z: -8.5, speed: 0.18 },
            { mesh: createCloudCluster(1.4), baseX: 0.2, y: 5.0, z: -9.2, speed: 0.13 },
            { mesh: createCloudCluster(1.1), baseX: 6.2, y: 4.2, z: -8.2, speed: 0.21 },
            { mesh: createCloudCluster(0.95), baseX: -3.4, y: 3.8, z: -7.8, speed: 0.16 },
        ];
        clouds.forEach((c) => {
            c.mesh.position.set(c.baseX, c.y, c.z);
            worldGroup.add(c.mesh);
        });

        const caps = [
            {
                ...createGradCap(0.92),
                desktopPos: new THREE.Vector3(-4.6, 2.7, 0.6),
                mobilePos: new THREE.Vector3(-1.45, 3.3, 0.4),
                phase: 0.2,
                speed: 0.65,
            },
            {
                ...createGradCap(0.84),
                desktopPos: new THREE.Vector3(4.8, 2.4, 0.8),
                mobilePos: new THREE.Vector3(1.55, 3.1, 0.5),
                phase: 1.7,
                speed: 0.58,
            },
            {
                ...createGradCap(0.76),
                desktopPos: new THREE.Vector3(2.8, 3.3, -1.0),
                mobilePos: new THREE.Vector3(0.2, 3.8, -0.5),
                phase: 3.1,
                speed: 0.52,
            },
        ];
        caps.forEach((c) => worldGroup.add(c.group));

        const diplomas = [
            {
                mesh: createDiplomaRoll(0.9, 0xd6453a),
                desktopPos: new THREE.Vector3(-5.0, 0.6, 0.9),
                mobilePos: new THREE.Vector3(-1.5, -1.65, 1.1),
                phase: 0.8,
                speed: 0.6,
            },
            {
                mesh: createDiplomaRoll(0.82, 0x0b58c8),
                desktopPos: new THREE.Vector3(5.2, 0.5, 0.7),
                mobilePos: new THREE.Vector3(1.65, -1.55, 1.0),
                phase: 2.3,
                speed: 0.54,
            },
        ];
        diplomas.forEach((d) => worldGroup.add(d.mesh));

        const balloons = [
            {
                mesh: createGradBalloon(0x0b58c8, 0.95),
                desktopPos: new THREE.Vector3(-5.8, -0.6, 0.2),
                mobilePos: new THREE.Vector3(-1.85, 1.5, -0.2),
                phase: 0.4,
                speed: 0.45,
            },
            {
                mesh: createGradBalloon(0xf4bd3e, 0.9),
                desktopPos: new THREE.Vector3(5.9, -0.4, 0.3),
                mobilePos: new THREE.Vector3(1.9, 1.7, -0.2),
                phase: 1.9,
                speed: 0.5,
            },
            {
                mesh: createGradBalloon(0xfbf4e4, 0.82),
                desktopPos: new THREE.Vector3(-3.9, 3.1, -1.2),
                mobilePos: new THREE.Vector3(-1.2, 2.5, -0.8),
                phase: 3.4,
                speed: 0.42,
            },
            {
                mesh: createGradBalloon(0x1b1e26, 0.85),
                desktopPos: new THREE.Vector3(4.2, 3.0, -1.3),
                mobilePos: new THREE.Vector3(1.3, 2.6, -0.8),
                phase: 4.2,
                speed: 0.48,
            },
        ];
        balloons.forEach((b) => worldGroup.add(b.mesh));

        const bookItems = [
            {
                mesh: createAcademicBooks(0.85),
                desktopPos: new THREE.Vector3(-4.2, -1.2, 1.2),
                mobilePos: new THREE.Vector3(-1.35, -2.0, 1.3),
                phase: 1.2,
                speed: 0.44,
            },
            {
                mesh: createAcademicBooks(0.76),
                desktopPos: new THREE.Vector3(4.6, -1.1, 1.1),
                mobilePos: new THREE.Vector3(1.45, -1.95, 1.2),
                phase: 2.8,
                speed: 0.4,
            },
        ];
        bookItems.forEach((bk) => worldGroup.add(bk.mesh));

        const bears = [
            {
                mesh: createGradBear(0.95),
                desktopPos: new THREE.Vector3(-5.9, 1.7, -0.3),
                mobilePos: new THREE.Vector3(-1.65, 2.2, -0.3),
                phase: 0.5,
                speed: 0.52,
            },
            {
                mesh: createGradBear(0.88),
                desktopPos: new THREE.Vector3(5.8, 1.4, -0.4),
                mobilePos: new THREE.Vector3(1.7, 2.0, -0.3),
                phase: 2.1,
                speed: 0.48,
            },
        ];
        bears.forEach((br) => worldGroup.add(br.mesh));

        const bouquets = [
            {
                mesh: createGradBouquet(0.95),
                desktopPos: new THREE.Vector3(-3.3, -1.5, 1.5),
                mobilePos: new THREE.Vector3(-1.15, -2.35, 1.4),
                phase: 1.1,
                speed: 0.5,
            },
            {
                mesh: createGradBouquet(0.9),
                desktopPos: new THREE.Vector3(3.5, -1.45, 1.4),
                mobilePos: new THREE.Vector3(1.2, -2.3, 1.3),
                phase: 2.7,
                speed: 0.46,
            },
        ];
        bouquets.forEach((bq) => worldGroup.add(bq.mesh));

        const bubbleTints = [0xdff2ff, 0xffe8cc, 0xd4e8ff, 0xfff5d6];
        const BUBBLE_MAX = 20;
        const bubbles = Array.from({ length: BUBBLE_MAX }, (_, idx) => {
            const radius = 0.14 + (idx % 4) * 0.05;
            const mesh = createBubbleOrb(radius, bubbleTints[idx % bubbleTints.length]);
            const baseX = (Math.random() - 0.5) * 13;
            const y = -3.0 + Math.random() * 7.6;
            const z = -0.8 + Math.random() * 2.6;
            mesh.position.set(baseX, y, z);
            worldGroup.add(mesh);
            return {
                mesh,
                baseX,
                y,
                z,
                riseSpeed: 0.35 + (idx % 5) * 0.1,
                phase: idx * 0.85,
            };
        });

        const skinPalette = [0xf4cfb4, 0xedc2a3, 0xf6d5bd, 0xe6b898];
        const hairPalette = [0x181515, 0x2c201b, 0x4d3224, 0x6b4c3b];
        const hairStyles = ['short', 'side-part', 'long', 'ponytail', 'bob'] as const;
        const handProps = ['none', 'none', 'diploma', 'flower'] as const;
        const rowZDesktop = [-1.55, -2.0, -2.45, -2.9, -3.35];
        const rowZMobile = [-1.45, -1.85, -2.25, -2.65, -3.05];
        const desktopRows = 5;
        const desktopPerRow = 14;
        const mobileCols = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

        let cumulativeTossDelay = 0;
        const studentConfigs = Array.from({ length: desktopRows * desktopPerRow }, (_, idx) => {
            const row = Math.floor(idx / desktopPerRow);
            const col = idx % desktopPerRow;
            const xDesktop = -6.0 + col * 0.88 + (row % 2) * 0.36 + (Math.random() - 0.5) * 0.16;
            const zDesktop = rowZDesktop[row] + (Math.random() - 0.5) * 0.14;

            const mColIdx = mobileCols.indexOf(col);
            const mobileVisible = mColIdx !== -1;
            const xMobile = mobileVisible
                ? -2.65 + mColIdx * 0.62 + (row % 2) * 0.22 + (Math.random() - 0.5) * 0.1
                : 0;
            const zMobile = rowZMobile[row] + (Math.random() - 0.5) * 0.1;

            cumulativeTossDelay += 0.5 + Math.random() * 0.5;
            const hairStyle = hairStyles[(idx * 3 + row) % hairStyles.length];
            const isFemale =
                hairStyle === 'long' || hairStyle === 'ponytail' || hairStyle === 'bob';

            return {
                skinColor: skinPalette[idx % skinPalette.length],
                hairColor: hairPalette[(idx + row) % hairPalette.length],
                hairStyle,
                hasGlasses: idx % 3 === 1,
                hasBlush: isFemale || idx % 5 === 0,
                handProp: handProps[(idx + row) % handProps.length],
                heightScale: 0.93 + ((idx * 7) % 15) * 0.01,
                mirrorWave: (idx + row) % 2 === 1,
                desktopPos: new THREE.Vector3(xDesktop, -1.5, zDesktop),
                mobilePos: new THREE.Vector3(xMobile, -1.52, zMobile),
                yaw: (Math.random() - 0.5) * 0.75,
                headYaw: (Math.random() - 0.5) * 1.15,
                phase: idx * 0.39,
                tossDelay: cumulativeTossDelay,
                tossPeriod: 3.1 + Math.random() * 1.5,
                mobileVisible,
            };
        });

        const students = studentConfigs.map((cfg) => {
            const s = createGradStudent({
                skinColor: cfg.skinColor,
                hairColor: cfg.hairColor,
                hairStyle: cfg.hairStyle,
                hasGlasses: cfg.hasGlasses,
                hasBlush: cfg.hasBlush,
                handProp: cfg.handProp,
                mirrorWave: cfg.mirrorWave,
                scale: 1.05 * cfg.heightScale,
            });
            s.group.rotation.y = cfg.yaw;
            worldGroup.add(s.group);
            return { ...s, ...cfg };
        });

        const itBadge = createItCodeBadge(0.95);
        worldGroup.add(itBadge.mesh);

        const auditoriumDoors = createAuditoriumDoors();
        scene.add(auditoriumDoors.group);

        const tossCaps = Array.from({ length: 4 }, (_, idx) => {
            const cap = createGradCap(0.72);
            cap.group.visible = false;
            worldGroup.add(cap.group);
            return {
                ...cap,
                startX: -1.5 + idx * 1.0,
                vx: (idx - 1.5) * 0.45,
                vy: 4.8 + (idx % 2) * 0.6,
                spin: (idx % 2 === 0 ? 1 : -1) * 4.2,
            };
        });

        let tossTimer = 3.5;
        let tossActive = false;
        let tossElapsed = 0;

        const CONFETTI_MAX = 110;
        const confettiGeo = new THREE.BoxGeometry(0.11, 0.11, 0.02);
        const confettiMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const confettiMesh = new THREE.InstancedMesh(confettiGeo, confettiMat, CONFETTI_MAX);
        const confettiPalette = [
            new THREE.Color(0x0b58c8),
            new THREE.Color(0xf4bd3e),
            new THREE.Color(0xd6453a),
            new THREE.Color(0xffffff),
            new THREE.Color(0xfbf4e4),
        ];
        const confettiState = Array.from({ length: CONFETTI_MAX }, (_, i) => {
            confettiMesh.setColorAt(i, confettiPalette[i % confettiPalette.length]);
            return {
                x: (Math.random() - 0.5) * 14,
                y: Math.random() * 8 - 2,
                z: (Math.random() - 0.5) * 5,
                vy: 0.45 + Math.random() * 0.65,
                vx: (Math.random() - 0.5) * 0.35,
                rx: Math.random() * Math.PI,
                ry: Math.random() * Math.PI,
                spin: 1.2 + Math.random() * 2.2,
                burstY: 0,
                burstVy: 0,
            };
        });
        if (confettiMesh.instanceColor) confettiMesh.instanceColor.needsUpdate = true;
        worldGroup.add(confettiMesh);

        const STAR_MAX = 42;
        const starGeo = new THREE.OctahedronGeometry(0.085, 0);
        const starMat = new THREE.MeshBasicMaterial({ color: 0xffe588 });
        const starMesh = new THREE.InstancedMesh(starGeo, starMat, STAR_MAX);
        const starState = Array.from({ length: STAR_MAX }, () => ({
            x: (Math.random() - 0.5) * 13,
            y: Math.random() * 5.2 - 0.5,
            z: -1.5 - Math.random() * 4.5,
            phase: Math.random() * Math.PI * 2,
            speed: 1.5 + Math.random() * 2.0,
        }));
        worldGroup.add(starMesh);

        const LEAF_MAX = 28;
        const leafGeo = new THREE.BoxGeometry(0.14, 0.06, 0.02);
        const leafMat = new THREE.MeshBasicMaterial({ color: 0x73c458 });
        const leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, LEAF_MAX);
        const leafState = Array.from({ length: LEAF_MAX }, () => ({
            x: (Math.random() - 0.5) * 14,
            y: Math.random() * 6 - 1,
            z: -1 - Math.random() * 3.5,
            speed: 0.35 + Math.random() * 0.4,
            phase: Math.random() * Math.PI * 2,
        }));
        worldGroup.add(leafMesh);

        const applyResponsiveScene = (nextMode: SceneMode) => {
            mode = nextMode;
            const w = window.innerWidth;
            const h = container.clientHeight || window.innerHeight;
            camera.aspect = w / h;

            if (nextMode === 'mobile') {
                camera.fov = 54;
                camera.position.set(0.35, 1.35, 10.2);
                campus.position.set(-0.2, -0.15, 0);
                signGroup.position.set(0.75, -0.72, -2.35);
                trees[0].position.set(-3.6, -1.5, -3.2);
                trees[1].position.set(-2.3, -1.5, -4.4);
                trees[2].position.set(3.8, -1.5, -3.2);
                trees[3].position.set(4.9, -1.5, -4.4);
                pixelPass.setPixelSize(2);
                renderer.shadowMap.enabled = false;
                sunLight.castShadow = false;
                confettiMesh.count = 45;
                starMesh.count = 20;
                leafMesh.count = 12;
                caps.forEach((c) => c.group.scale.setScalar(0.66));
                diplomas.forEach((d) => d.mesh.scale.setScalar(0.68));
                balloons.forEach((b) => b.mesh.scale.setScalar(0.68));
                bookItems.forEach((bk) => bk.mesh.scale.setScalar(0.65));
                bears.forEach((br) => br.mesh.scale.setScalar(0.68));
                bouquets.forEach((bq) => bq.mesh.scale.setScalar(0.68));
                bubbles.forEach((bb, idx) => {
                    bb.mesh.visible = idx < 8;
                    bb.mesh.scale.setScalar(0.72);
                });
                students.forEach((st) => {
                    st.group.visible = st.mobileVisible;
                    st.group.position.copy(st.mobilePos);
                    st.group.scale.setScalar(0.84 * st.heightScale);
                });
                itBadge.mesh.position.set(-0.65, -0.15, -2.05);
                itBadge.mesh.scale.setScalar(0.75);
            } else if (nextMode === 'tablet') {
                camera.fov = 44;
                camera.position.set(0, 1.35, 10.8);
                campus.position.set(0, 0, 0);
                signGroup.position.set(1.75, -0.62, -2.9);
                trees[0].position.set(-4.7, -1.5, -3.2);
                trees[1].position.set(-3.1, -1.5, -4.4);
                trees[2].position.set(4.8, -1.5, -3.3);
                trees[3].position.set(6.1, -1.5, -4.5);
                pixelPass.setPixelSize(3);
                renderer.shadowMap.enabled = false;
                sunLight.castShadow = false;
                confettiMesh.count = 75;
                starMesh.count = 30;
                leafMesh.count = 18;
                caps.forEach((c) => c.group.scale.setScalar(0.84));
                diplomas.forEach((d) => d.mesh.scale.setScalar(0.84));
                balloons.forEach((b) => b.mesh.scale.setScalar(0.84));
                bookItems.forEach((bk) => bk.mesh.scale.setScalar(0.82));
                bears.forEach((br) => br.mesh.scale.setScalar(0.84));
                bouquets.forEach((bq) => bq.mesh.scale.setScalar(0.84));
                bubbles.forEach((bb, idx) => {
                    bb.mesh.visible = idx < 14;
                    bb.mesh.scale.setScalar(0.88);
                });
                students.forEach((st) => {
                    st.group.visible = true;
                    st.group.position.copy(st.desktopPos);
                    st.group.scale.setScalar(0.96 * st.heightScale);
                });
                itBadge.mesh.position.set(-1.25, -0.05, -2.2);
                itBadge.mesh.scale.setScalar(0.88);
            } else {
                camera.fov = 40;
                camera.position.set(0, 1.35, 11.2);
                campus.position.set(0, 0, 0);
                signGroup.position.set(1.9, -0.62, -3.0);
                trees[0].position.set(-5.2, -1.5, -3.2);
                trees[1].position.set(-3.4, -1.5, -4.4);
                trees[2].position.set(5.2, -1.5, -3.3);
                trees[3].position.set(6.8, -1.5, -4.5);
                pixelPass.setPixelSize(3);
                renderer.shadowMap.enabled = true;
                sunLight.castShadow = true;
                confettiMesh.count = CONFETTI_MAX;
                starMesh.count = STAR_MAX;
                leafMesh.count = LEAF_MAX;
                caps.forEach((c) => c.group.scale.setScalar(1));
                diplomas.forEach((d) => d.mesh.scale.setScalar(1));
                balloons.forEach((b) => b.mesh.scale.setScalar(1));
                bookItems.forEach((bk) => bk.mesh.scale.setScalar(1));
                bears.forEach((br) => br.mesh.scale.setScalar(1));
                bouquets.forEach((bq) => bq.mesh.scale.setScalar(1));
                bubbles.forEach((bb) => {
                    bb.mesh.visible = true;
                    bb.mesh.scale.setScalar(1);
                });
                students.forEach((st) => {
                    st.group.visible = true;
                    st.group.position.copy(st.desktopPos);
                    st.group.scale.setScalar(1.05 * st.heightScale);
                });
                itBadge.mesh.position.set(-1.25, 0.05, -2.2);
                itBadge.mesh.scale.setScalar(0.95);
            }

            camera.updateProjectionMatrix();
            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, nextMode === 'mobile' ? 1.25 : 1.5),
            );
            renderer.setSize(w, h);
            composer.setSize(w, h);
        };

        applyResponsiveScene(mode);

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
            targetDragYaw = THREE.MathUtils.clamp(targetDragYaw + dx * 0.0028, -0.28, 0.28);
            targetDragPitch = THREE.MathUtils.clamp(targetDragPitch + dy * 0.002, -0.16, 0.16);
        };

        let lastWidth = window.innerWidth;
        let lastHeight = container.clientHeight || window.innerHeight;

        const onPointerDown = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;
            const el = e.target as HTMLElement | null;
            if (el?.closest('button, a, input, [role="dialog"], .pixel-card, .envelope-glass'))
                return;
            isDragging = true;
            lastPointerX = e.clientX;
            lastPointerY = e.clientY;
        };

        const onPointerUp = () => {
            isDragging = false;
        };

        const onResize = () => {
            const w = window.innerWidth;
            const h = container.clientHeight || window.innerHeight;
            if (w === lastWidth && Math.abs(h - lastHeight) < 150) return;
            lastWidth = w;
            lastHeight = h;
            applyResponsiveScene(getSceneMode(w));
        };

        let doorsActive = false;
        let doorsElapsed = 0;
        const onAuditoriumDoors = () => {
            doorsActive = true;
            doorsElapsed = 0;
            auditoriumDoors.group.visible = true;
            auditoriumDoors.leftDoorPivot.rotation.y = 0;
            auditoriumDoors.rightDoorPivot.rotation.y = 0;
            auditoriumDoors.beamMat.opacity = 0;
            auditoriumDoors.materials.forEach((m) => {
                m.opacity = 1;
            });
        };

        let grandBurstTimer = 0;
        const onCelebrationBurst = () => {
            doorsActive = false;
            auditoriumDoors.group.visible = false;
            grandBurstTimer = 2.65;
            tossActive = true;
            tossElapsed = 0;
            tossCaps.forEach((tc) => {
                tc.group.visible = true;
            });
            confettiState.forEach((cf) => {
                cf.burstY = -0.7;
                cf.burstVy = 3.8 + Math.random() * 3.0;
            });
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerdown', onPointerDown, { passive: true });
        window.addEventListener('pointerup', onPointerUp, { passive: true });
        window.addEventListener('resize', onResize);
        window.addEventListener('hcmus-auditorium-doors', onAuditoriumDoors);
        window.addEventListener('hcmus-celebration-burst', onCelebrationBurst);

        let raf = 0;
        const clock = new THREE.Clock();
        const dummy = new THREE.Object3D();
        const baseLook = new THREE.Vector3();

        const animate = () => {
            raf = requestAnimationFrame(animate);
            const dt = Math.min(clock.getDelta(), 0.05);
            const elapsed = clock.elapsedTime;

            currentMouseX += (targetMouseX - currentMouseX) * 0.05;
            currentMouseY += (targetMouseY - currentMouseY) * 0.05;

            if (!isDragging) {
                targetDragYaw *= 0.95;
                targetDragPitch *= 0.95;
            }
            currentDragYaw += (targetDragYaw - currentDragYaw) * 0.08;
            currentDragPitch += (targetDragPitch - currentDragPitch) * 0.08;

            if (doorsActive) {
                doorsElapsed += dt;
                if (mode === 'mobile') {
                    auditoriumDoors.group.position.set(0.35, 1.35, 5.9);
                    auditoriumDoors.group.scale.set(0.92, 1.18, 1);
                } else {
                    auditoriumDoors.group.position.set(0, 1.35, 6.9);
                    auditoriumDoors.group.scale.set(1.38, 1.05, 1);
                }
                const openT = THREE.MathUtils.clamp((doorsElapsed - 0.22) / 1.55, 0, 1);
                const easeDoor = openT * openT * (3 - 2 * openT);
                auditoriumDoors.leftDoorPivot.rotation.y = -easeDoor * 1.72;
                auditoriumDoors.rightDoorPivot.rotation.y = easeDoor * 1.72;
                auditoriumDoors.beamMat.opacity = Math.sin(openT * Math.PI) * 0.55;

                const fadeOut =
                    doorsElapsed > 1.75
                        ? Math.max(0, 1 - (doorsElapsed - 1.75) / 0.45)
                        : Math.min(1, doorsElapsed / 0.22);
                auditoriumDoors.materials.forEach((m) => {
                    m.opacity = fadeOut;
                });

                const baseCamZ = mode === 'mobile' ? 10.2 : mode === 'tablet' ? 10.8 : 11.2;
                camera.position.z = baseCamZ - easeDoor * 1.15;

                if (doorsElapsed >= 2.2) {
                    doorsActive = false;
                    auditoriumDoors.group.visible = false;
                }
            } else {
                const baseCamZ = mode === 'mobile' ? 10.2 : mode === 'tablet' ? 10.8 : 11.2;
                camera.position.z += (baseCamZ - camera.position.z) * Math.min(1, dt * 4);
            }

            const baseCamX = mode === 'mobile' ? 0.35 : 0;
            const baseCamY = 1.35;
            camera.position.x = baseCamX + currentMouseX * (mode === 'mobile' ? 0.22 : 0.42);
            camera.position.y = baseCamY - currentMouseY * (mode === 'mobile' ? 0.15 : 0.24);
            baseLook.set(mode === 'mobile' ? 0.25 : 0, 0.85, -2.5);
            camera.lookAt(baseLook);

            worldGroup.rotation.y = currentDragYaw + currentMouseX * 0.04;
            worldGroup.rotation.x = currentDragPitch - currentMouseY * 0.025;

            if (!reduced) {
                clouds.forEach((c, idx) => {
                    c.mesh.position.x += c.speed * dt;
                    if (c.mesh.position.x > 11.5) c.mesh.position.x = -11.5;
                    c.mesh.position.y = c.y + Math.sin(elapsed * 0.35 + idx) * 0.08;
                });

                caps.forEach((c) => {
                    const anchor = mode === 'mobile' ? c.mobilePos : c.desktopPos;
                    c.group.position.set(
                        anchor.x + Math.cos(elapsed * c.speed * 0.7 + c.phase) * 0.14,
                        anchor.y + Math.sin(elapsed * c.speed + c.phase) * 0.22,
                        anchor.z,
                    );
                    c.group.rotation.set(
                        0.22 + Math.sin(elapsed * 0.5 + c.phase) * 0.12,
                        elapsed * 0.35 + c.phase,
                        Math.cos(elapsed * 0.45 + c.phase) * 0.12,
                    );
                    c.tasselPivot.rotation.z = Math.sin(elapsed * 2.2 + c.phase) * 0.18;
                });

                diplomas.forEach((d) => {
                    const anchor = mode === 'mobile' ? d.mobilePos : d.desktopPos;
                    d.mesh.position.set(
                        anchor.x + Math.sin(elapsed * d.speed * 0.5 + d.phase) * 0.16,
                        anchor.y + Math.cos(elapsed * d.speed + d.phase) * 0.2,
                        anchor.z,
                    );
                    d.mesh.rotation.set(
                        0.15,
                        Math.sin(elapsed * 0.45 + d.phase) * 0.4,
                        0.28 + Math.cos(elapsed * 0.4 + d.phase) * 0.12,
                    );
                });

                balloons.forEach((b) => {
                    const anchor = mode === 'mobile' ? b.mobilePos : b.desktopPos;
                    b.mesh.position.set(
                        anchor.x + Math.sin(elapsed * b.speed + b.phase) * 0.14,
                        anchor.y + Math.sin(elapsed * b.speed * 1.2 + b.phase) * 0.26,
                        anchor.z,
                    );
                    b.mesh.rotation.z = Math.sin(elapsed * 0.9 + b.phase) * 0.09;
                });

                bookItems.forEach((bk) => {
                    const anchor = mode === 'mobile' ? bk.mobilePos : bk.desktopPos;
                    bk.mesh.position.set(
                        anchor.x,
                        anchor.y + Math.sin(elapsed * bk.speed + bk.phase) * 0.14,
                        anchor.z,
                    );
                    bk.mesh.rotation.y = Math.sin(elapsed * 0.3 + bk.phase) * 0.25;
                });

                bears.forEach((br) => {
                    const anchor = mode === 'mobile' ? br.mobilePos : br.desktopPos;
                    br.mesh.position.set(
                        anchor.x + Math.sin(elapsed * br.speed * 0.6 + br.phase) * 0.14,
                        anchor.y + Math.sin(elapsed * br.speed + br.phase) * 0.22,
                        anchor.z,
                    );
                    br.mesh.rotation.y = Math.sin(elapsed * 0.5 + br.phase) * 0.32;
                    br.mesh.rotation.z = Math.cos(elapsed * 0.4 + br.phase) * 0.08;
                });

                bouquets.forEach((bq) => {
                    const anchor = mode === 'mobile' ? bq.mobilePos : bq.desktopPos;
                    bq.mesh.position.set(
                        anchor.x + Math.cos(elapsed * bq.speed * 0.65 + bq.phase) * 0.12,
                        anchor.y + Math.sin(elapsed * bq.speed + bq.phase) * 0.2,
                        anchor.z,
                    );
                    bq.mesh.rotation.y = elapsed * 0.3 + bq.phase;
                    bq.mesh.rotation.z = Math.sin(elapsed * 0.55 + bq.phase) * 0.12;
                });

                bubbles.forEach((bb) => {
                    if (!bb.mesh.visible) return;
                    bb.y += bb.riseSpeed * dt;
                    if (bb.y > 4.6) {
                        bb.y = -3.1;
                    }
                    bb.mesh.position.set(
                        bb.baseX + Math.sin(elapsed * 0.75 + bb.phase) * 0.35,
                        bb.y,
                        bb.z,
                    );
                    bb.mesh.rotation.y = elapsed * 0.25 + bb.phase;
                });

                if (grandBurstTimer > 0) {
                    grandBurstTimer = Math.max(0, grandBurstTimer - dt);
                }

                students.forEach((st, idx) => {
                    if (!st.group.visible) return;
                    const baseY = mode === 'mobile' ? st.mobilePos.y : st.desktopPos.y;
                    st.waveArmPivot.rotation.z =
                        st.side * (2.56 + Math.sin(elapsed * 2.9 + st.phase) * 0.22);
                    st.headPivot.rotation.x = -0.38 + Math.sin(elapsed * 1.1 + st.phase) * 0.045;
                    st.headPivot.rotation.y =
                        st.headYaw + Math.sin(elapsed * 0.85 + st.phase) * 0.16;
                    if (grandBurstTimer > 0) {
                        const bt = 2.65 - grandBurstTimer;
                        const jumpDelay = (idx % 7) * 0.09;
                        const jt = Math.max(0, bt - jumpDelay);
                        const jumpArc = Math.abs(Math.sin(jt * (4.8 + (idx % 3) * 0.65)));
                        st.group.position.y = baseY + jumpArc * (0.28 + (idx % 4) * 0.05);
                        const capT = Math.max(0, bt - (idx % 5) * 0.06);
                        const lift = 4.5 * capT - 2.0 * capT * capT;
                        st.capPivot.position.y = 0.94 + Math.max(0, lift);
                        st.capPivot.rotation.set(capT * 5.2, capT * 3.8, capT * 2.1);
                    } else {
                        st.group.position.y = baseY;
                        const tossCycle = (elapsed + st.tossDelay) % st.tossPeriod;
                        if (tossCycle < 1.55) {
                            const lift = 4.0 * tossCycle - 2.55 * tossCycle * tossCycle;
                            st.capPivot.position.y = 0.94 + Math.max(0, lift);
                            st.capPivot.rotation.set(
                                tossCycle * 4.4,
                                tossCycle * 3.2,
                                tossCycle * 1.7,
                            );
                        } else {
                            st.capPivot.position.y = 0.94;
                            st.capPivot.rotation.set(0, 0, 0);
                        }
                    }
                });

                itBadge.mesh.position.y =
                    (mode === 'mobile' ? -0.15 : 0.05) + Math.sin(elapsed * 1.4) * 0.1;
                itBadge.mesh.rotation.y = Math.sin(elapsed * 0.8) * 0.18;

                tossTimer -= dt;
                if (!tossActive && tossTimer <= 0) {
                    tossActive = true;
                    tossElapsed = 0;
                    tossCaps.forEach((tc) => {
                        tc.group.visible = true;
                    });
                    confettiState.forEach((cf) => {
                        if (Math.random() > 0.55) {
                            cf.burstY = -0.8;
                            cf.burstVy = 3.2 + Math.random() * 2.5;
                        }
                    });
                }

                if (tossActive) {
                    tossElapsed += dt;
                    tossCaps.forEach((tc, idx) => {
                        const x = tc.startX + tc.vx * tossElapsed;
                        const y = -1.1 + tc.vy * tossElapsed - 1.95 * tossElapsed * tossElapsed;
                        tc.group.position.set(x, y, -1.6);
                        tc.group.rotation.set(
                            tossElapsed * tc.spin,
                            tossElapsed * tc.spin * 0.7 + idx,
                            tossElapsed * 1.5,
                        );
                        tc.tasselPivot.rotation.z = Math.sin(tossElapsed * 7 + idx) * 0.35;
                    });
                    if (tossElapsed > 2.8) {
                        tossActive = false;
                        tossTimer = 10 + Math.random() * 4;
                        tossCaps.forEach((tc) => {
                            tc.group.visible = false;
                        });
                    }
                }

                const cCount = confettiMesh.count;
                for (let i = 0; i < cCount; i++) {
                    const c = confettiState[i];
                    if (c.burstVy > 0) {
                        c.burstY += c.burstVy * dt;
                        c.burstVy -= 3.5 * dt;
                        c.y = c.burstY;
                    } else {
                        c.y -= c.vy * dt;
                        if (c.y < -2.4) {
                            c.y = 5.4;
                            c.x = (Math.random() - 0.5) * 14;
                        }
                    }
                    c.x += Math.sin(elapsed * 1.4 + i) * 0.18 * dt + c.vx * dt;
                    c.rx += c.spin * dt;
                    c.ry += c.spin * 0.8 * dt;

                    dummy.position.set(c.x, c.y, c.z);
                    dummy.rotation.set(c.rx, c.ry, 0);
                    dummy.scale.setScalar(1);
                    dummy.updateMatrix();
                    confettiMesh.setMatrixAt(i, dummy.matrix);
                }
                confettiMesh.instanceMatrix.needsUpdate = true;

                const sCount = starMesh.count;
                for (let i = 0; i < sCount; i++) {
                    const s = starState[i];
                    const pulse = Math.max(
                        0.05,
                        0.65 + 0.65 * Math.sin(elapsed * s.speed + s.phase),
                    );
                    dummy.position.set(s.x, s.y + Math.sin(elapsed * 0.6 + s.phase) * 0.15, s.z);
                    dummy.rotation.set(0, elapsed * 0.8 + s.phase, 0);
                    dummy.scale.setScalar(pulse);
                    dummy.updateMatrix();
                    starMesh.setMatrixAt(i, dummy.matrix);
                }
                starMesh.instanceMatrix.needsUpdate = true;

                const lCount = leafMesh.count;
                for (let i = 0; i < lCount; i++) {
                    const l = leafState[i];
                    l.y -= l.speed * dt;
                    if (l.y < -2.0) l.y = 4.6;
                    dummy.position.set(l.x + Math.sin(elapsed * 0.9 + l.phase) * 0.35, l.y, l.z);
                    dummy.rotation.set(elapsed + l.phase, elapsed * 0.7, l.phase);
                    dummy.scale.setScalar(1);
                    dummy.updateMatrix();
                    leafMesh.setMatrixAt(i, dummy.matrix);
                }
                leafMesh.instanceMatrix.needsUpdate = true;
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
            window.removeEventListener('hcmus-auditorium-doors', onAuditoriumDoors);
            window.removeEventListener('hcmus-celebration-burst', onCelebrationBurst);

            skyTex.dispose();
            facadeTileTex.dispose();
            facadeTitleTex.dispose();
            hcmusSignTex.dispose();
            groundTex.dispose();
            itBadge.tex.dispose();

            confettiGeo.dispose();
            confettiMat.dispose();
            starGeo.dispose();
            starMat.dispose();
            leafGeo.dispose();
            leafMat.dispose();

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

            auditoriumDoors.group.traverse((obj) => {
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
            className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden touch-pan-y"
            aria-hidden="true"
        />
    );
}
