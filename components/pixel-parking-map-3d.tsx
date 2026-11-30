'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createHcmusSignTexture } from '@/lib/pixel-world-builders';

function createCrispLabel(
    title: string,
    subtitle: string | null,
    bgColor: string,
    textColor: string,
    borderColor: string,
    scaleX = 2.4,
) {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = subtitle ? 168 : 120;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        const w = canvas.width - 16;
        const h = canvas.height - 16;
        ctx.beginPath();
        ctx.roundRect(8, 8, w, h, 24);
        ctx.fillStyle = bgColor;
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = borderColor;
        ctx.stroke();

        ctx.fillStyle = textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (subtitle) {
            ctx.font = '700 40px "Chakra Petch", "Segoe UI", sans-serif';
            ctx.fillText(title, canvas.width / 2, 62);
            ctx.font = '600 28px "Chakra Petch", "Segoe UI", sans-serif';
            ctx.globalAlpha = 0.85;
            ctx.fillText(subtitle, canvas.width / 2, 114);
        } else {
            ctx.font = '700 38px "Chakra Petch", "Segoe UI", sans-serif';
            ctx.fillText(title, canvas.width / 2, canvas.height / 2);
        }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(scaleX, scaleX * (canvas.height / canvas.width), 1);
    sprite.renderOrder = 10;
    return { sprite, tex, mat };
}

function createNowzoneSignTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 256, 96);
        const letters = [
            { ch: 'N', c: '#ef4444', x: 34 },
            { ch: 'O', c: '#38bdf8', x: 64 },
            { ch: 'W', c: '#4ade80', x: 96 },
            { ch: 'Z', c: '#facc15', x: 130 },
            { ch: 'O', c: '#fb923c', x: 160 },
            { ch: 'N', c: '#a78bfa', x: 192 },
            { ch: 'E', c: '#f472b6', x: 222 },
        ];
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        letters.forEach((l) => {
            ctx.fillStyle = l.c;
            ctx.fillText(l.ch, l.x, 48);
        });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

export function PixelParkingMap3D() {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const zoomActionRef = useRef<(delta: number) => void>(() => {});
    const resetActionRef = useRef<() => void>(() => {});

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const w = container.clientWidth || 640;
        const h = container.clientHeight || 320;
        const isMobile = w < 520;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xeef5ff);

        const defaultPos = new THREE.Vector3(0.5, isMobile ? 9.4 : 7.8, isMobile ? 9.0 : 7.4);
        const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 60);
        camera.position.copy(defaultPos);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.enableZoom = true;
        controls.enablePan = true;
        controls.minDistance = 4.2;
        controls.maxDistance = 14.5;
        controls.minPolarAngle = 0.22;
        controls.maxPolarAngle = Math.PI / 2.25;
        controls.target.set(-0.2, 0.2, 0.1);
        controls.update();

        zoomActionRef.current = (factor: number) => {
            const offset = camera.position.clone().sub(controls.target);
            const nextLen = THREE.MathUtils.clamp(
                offset.length() * factor,
                controls.minDistance,
                controls.maxDistance,
            );
            offset.setLength(nextLen);
            camera.position.copy(controls.target).add(offset);
            controls.update();
        };

        resetActionRef.current = () => {
            camera.position.copy(defaultPos);
            controls.target.set(-0.2, 0.2, 0.1);
            controls.update();
        };

        scene.add(new THREE.AmbientLight(0xfff7eb, 1.15));
        scene.add(new THREE.HemisphereLight(0xdbeafe, 0x94a3b8, 0.55));
        const sun = new THREE.DirectionalLight(0xfff1d6, 1.65);
        sun.position.set(6, 10, 6);
        sun.castShadow = true;
        sun.shadow.mapSize.set(1024, 1024);
        sun.shadow.camera.near = 1;
        sun.shadow.camera.far = 26;
        sun.shadow.camera.left = -8;
        sun.shadow.camera.right = 8;
        sun.shadow.camera.top = 7;
        sun.shadow.camera.bottom = -7;
        scene.add(sun);

        const mapGroup = new THREE.Group();
        scene.add(mapGroup);

        const groundMat = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.9 });
        const blockMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.88 });
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.82 });
        const laneMat = new THREE.MeshBasicMaterial({ color: 0xfaf6ee });
        const shortcutMat = new THREE.MeshStandardMaterial({ color: 0x7fb398, roughness: 0.78 });
        const creamMat = new THREE.MeshStandardMaterial({ color: 0xfbf7ee, roughness: 0.65 });
        const pureWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 });
        const lhpYellowMat = new THREE.MeshStandardMaterial({ color: 0xf3dca0, roughness: 0.7 });
        const lhpRoofMat = new THREE.MeshStandardMaterial({ color: 0xc24d3a, roughness: 0.6 });
        const slateRoofMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55 });
        const shutterMat = new THREE.MeshStandardMaterial({ color: 0x694836, roughness: 0.75 });
        const ironMat = new THREE.MeshStandardMaterial({ color: 0x1d4352, roughness: 0.55 });
        const concreteMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.75 });
        const blueMat = new THREE.MeshStandardMaterial({ color: 0x0b58c8, roughness: 0.45 });
        const glassMat = new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            roughness: 0.18,
            metalness: 0.25,
        });
        const mallGlassMat = new THREE.MeshStandardMaterial({
            color: 0x2563eb,
            roughness: 0.15,
            metalness: 0.3,
        });
        const goldMat = new THREE.MeshStandardMaterial({
            color: 0xf4bd3e,
            roughness: 0.32,
            metalness: 0.25,
        });
        const pinRedMat = new THREE.MeshStandardMaterial({
            color: 0xe11d48,
            roughness: 0.28,
            metalness: 0.12,
        });
        const greenMat = new THREE.MeshStandardMaterial({ color: 0x3b8c4e, roughness: 0.75 });
        const leafLightMat = new THREE.MeshStandardMaterial({ color: 0x5cb364, roughness: 0.72 });
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4a35, roughness: 0.85 });

        const hcmusSignTex = createHcmusSignTexture();
        const nowzoneSignTex = createNowzoneSignTexture();

        const base = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.36, 10.6), groundMat);
        base.position.y = -0.18;
        base.receiveShadow = true;
        mapGroup.add(base);

        const nvcRoad = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.03, 10.6), roadMat);
        nvcRoad.position.set(0.25, 0.066, 0);
        nvcRoad.receiveShadow = true;
        mapGroup.add(nvcRoad);

        for (let i = -4; i <= 4; i++) {
            const dash = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.014, 0.44), laneMat);
            dash.position.set(0.25, 0.086, i * 1.0);
            mapGroup.add(dash);
        }

        const advRoad = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.028, 0.92), roadMat);
        advRoad.position.set(0, 0.04, 3.85);
        advRoad.receiveShadow = true;
        mapGroup.add(advRoad);

        for (let i = -5; i <= 5; i++) {
            const advDash = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.014, 0.07), laneMat);
            advDash.position.set(i * 1.15, 0.056, 3.85);
            mapGroup.add(advDash);
        }

        [-0.3, -0.1, 0.1, 0.3].forEach((cz) => {
            const zebraW = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.014, 0.1), laneMat);
            zebraW.position.set(-1.32, 0.058, 3.85 + cz);
            mapGroup.add(zebraW);
            const zebraE = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.014, 0.1), laneMat);
            zebraE.position.set(1.82, 0.058, 3.85 + cz);
            mapGroup.add(zebraE);
        });
        [-0.36, -0.12, 0.12, 0.36].forEach((cx) => {
            const zebraN = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 0.26), laneMat);
            zebraN.position.set(0.25 + cx, 0.086, 3.16);
            mapGroup.add(zebraN);
            const zebraS = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 0.26), laneMat);
            zebraS.position.set(0.25 + cx, 0.086, 4.54);
            mapGroup.add(zebraS);
        });

        const medianMat = new THREE.MeshStandardMaterial({ color: 0x5f8d68, roughness: 0.8 });
        const motoLaneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.82 });

        const medianNorthLen = 8.2;
        const medianNorthZ = -1.2;

        const medianWest = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 0.06, medianNorthLen),
            medianMat,
        );
        medianWest.position.set(-0.46, 0.085, medianNorthZ);
        mapGroup.add(medianWest);

        const motoLaneWest = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.028, 10.6), motoLaneMat);
        motoLaneWest.position.set(-0.82, 0.052, 0);
        motoLaneWest.receiveShadow = true;
        mapGroup.add(motoLaneWest);

        const medianEast = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 0.06, medianNorthLen),
            medianMat,
        );
        medianEast.position.set(0.96, 0.085, medianNorthZ);
        mapGroup.add(medianEast);

        const motoLaneEast = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.028, 10.6), motoLaneMat);
        motoLaneEast.position.set(1.32, 0.052, 0);
        motoLaneEast.receiveShadow = true;
        mapGroup.add(motoLaneEast);

        const shortcutPath = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.024, 1.85), shortcutMat);
        shortcutPath.position.set(-3.05, 0.026, 1.15);
        mapGroup.add(shortcutPath);

        const overpassZ = -2.25;
        const overpassGroup = new THREE.Group();
        overpassGroup.position.set(0.25, 0.06, overpassZ);

        const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.12, 0.42), pureWhiteMat);
        bridgeDeck.position.y = 0.72;
        bridgeDeck.castShadow = true;
        overpassGroup.add(bridgeDeck);

        const railFront = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.14, 0.04), blueMat);
        railFront.position.set(0, 0.84, 0.19);
        overpassGroup.add(railFront);
        const railBack = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.14, 0.04), blueMat);
        railBack.position.set(0, 0.84, -0.19);
        overpassGroup.add(railBack);

        [-1.38, 1.38].forEach((px) => {
            const pier = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.34), concreteMat);
            pier.position.set(px, 0.36, 0);
            pier.castShadow = true;
            overpassGroup.add(pier);

            const ramp = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.36), concreteMat);
            ramp.position.set(px + Math.sign(px) * 0.28, 0.38, 0);
            ramp.rotation.z = -Math.sign(px) * 0.72;
            overpassGroup.add(ramp);
        });
        mapGroup.add(overpassGroup);

        const lhpPad = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.024, 2.55), blockMat);
        lhpPad.position.set(-2.95, 0.012, -3.2);
        mapGroup.add(lhpPad);

        const lhpGroup = new THREE.Group();
        lhpGroup.position.set(-3.1, 0.02, -3.2);
        const lhpMain = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 2.2), lhpYellowMat);
        lhpMain.position.set(-0.22, 0.24, 0);
        lhpMain.castShadow = true;
        lhpGroup.add(lhpMain);
        const lhpMainRoof = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.16, 2.3), lhpRoofMat);
        lhpMainRoof.position.set(-0.22, 0.56, 0);
        lhpMainRoof.castShadow = true;
        lhpGroup.add(lhpMainRoof);
        [-0.88, 0.88].forEach((wz) => {
            const wing = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.44, 0.42), lhpYellowMat);
            wing.position.set(0.14, 0.22, wz);
            wing.castShadow = true;
            lhpGroup.add(wing);
            const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.14, 0.48), lhpRoofMat);
            wingRoof.position.set(0.14, 0.51, wz);
            lhpGroup.add(wingRoof);
        });
        const lhpTower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.42), lhpYellowMat);
        lhpTower.position.set(-0.12, 0.78, 0);
        lhpGroup.add(lhpTower);
        const lhpClock = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.11, 0.04, 14),
            pureWhiteMat,
        );
        lhpClock.rotation.z = Math.PI / 2;
        lhpClock.position.set(0.1, 0.84, 0);
        lhpGroup.add(lhpClock);
        const lhpCap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.26, 4), lhpRoofMat);
        lhpCap.rotation.y = Math.PI / 4;
        lhpCap.position.set(-0.12, 1.14, 0);
        lhpGroup.add(lhpCap);
        mapGroup.add(lhpGroup);

        const hcmusPad = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.024, 2.65), blockMat);
        hcmusPad.position.set(-2.95, 0.012, -0.35);
        mapGroup.add(hcmusPad);

        const hcmusGroup = new THREE.Group();
        hcmusGroup.position.set(-2.75, 0.02, -0.35);
        const hcmusHall = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 2.25), creamMat);
        hcmusHall.position.set(-0.22, 0.36, 0);
        hcmusHall.castShadow = true;
        hcmusGroup.add(hcmusHall);
        const hcmusUpper = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.42, 1.65), pureWhiteMat);
        hcmusUpper.position.set(-0.34, 0.92, -0.05);
        hcmusUpper.castShadow = true;
        hcmusGroup.add(hcmusUpper);
        [-0.75, -0.38, 0, 0.38, 0.75].forEach((wz) => {
            const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.18), shutterMat);
            win.position.set(0.26, 0.42, wz);
            hcmusGroup.add(win);
        });
        const fence = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 2.4), ironMat);
        fence.position.set(0.62, 0.13, 0);
        hcmusGroup.add(fence);

        const signWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.44, 1.02), pureWhiteMat);
        signWall.position.set(0.74, 0.22, 0.22);
        signWall.castShadow = true;
        hcmusGroup.add(signWall);

        const signFaceMat = new THREE.MeshBasicMaterial({ map: hcmusSignTex });
        const signFace = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.92), [
            signFaceMat,
            blueMat,
            blueMat,
            blueMat,
            blueMat,
            blueMat,
        ]);
        signFace.position.set(0.84, 0.22, 0.22);
        hcmusGroup.add(signFace);
        mapGroup.add(hcmusGroup);

        const pinGroup = new THREE.Group();
        pinGroup.position.set(-2.75, 1.65, -0.35);
        const pinPoints = [
            new THREE.Vector2(0, -0.32),
            new THREE.Vector2(0.08, -0.15),
            new THREE.Vector2(0.22, 0.08),
            new THREE.Vector2(0.23, 0.22),
            new THREE.Vector2(0.15, 0.34),
            new THREE.Vector2(0, 0.38),
        ];
        const pinLathe = new THREE.Mesh(new THREE.LatheGeometry(pinPoints, 24), pinRedMat);
        pinLathe.castShadow = true;
        pinGroup.add(pinLathe);
        const pinRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 20), pureWhiteMat);
        pinRing.position.set(0, 0.18, 0.2);
        pinGroup.add(pinRing);
        const pinCenter = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), goldMat);
        pinCenter.position.set(0, 0.18, 0.2);
        pinGroup.add(pinCenter);
        mapGroup.add(pinGroup);

        const pinPulseGeo = new THREE.RingGeometry(0.28, 0.38, 28);
        const pinPulseMat = new THREE.MeshBasicMaterial({
            color: 0xe11d48,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.65,
        });
        const pinPulse = new THREE.Mesh(pinPulseGeo, pinPulseMat);
        pinPulse.rotation.x = -Math.PI / 2;
        pinPulse.position.set(-2.75, 0.09, -0.35);
        mapGroup.add(pinPulse);

        const hcmuePad = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.024, 1.8), blockMat);
        hcmuePad.position.set(-3.35, 0.012, 2.45);
        mapGroup.add(hcmuePad);

        const hcmueGroup = new THREE.Group();
        hcmueGroup.position.set(-3.35, 0.02, 2.45);
        const hcmueMain = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.68, 0.88), pureWhiteMat);
        hcmueMain.position.y = 0.34;
        hcmueMain.castShadow = true;
        hcmueGroup.add(hcmueMain);
        const hcmueMansard = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.2, 0.94), slateRoofMat);
        hcmueMansard.position.y = 0.78;
        hcmueGroup.add(hcmueMansard);
        const hcmueArch = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.56, 0.1), glassMat);
        hcmueArch.position.set(0, 0.28, 0.45);
        hcmueGroup.add(hcmueArch);
        const hcmueSteps = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.08, 0.24), lhpRoofMat);
        hcmueSteps.position.set(0, 0.04, 0.56);
        hcmueGroup.add(hcmueSteps);
        [-0.78, -0.48, 0.48, 0.78].forEach((px) => {
            const pillar = new THREE.Mesh(
                new THREE.CylinderGeometry(0.045, 0.05, 0.68, 12),
                pureWhiteMat,
            );
            pillar.position.set(px, 0.34, 0.48);
            hcmueGroup.add(pillar);
        });
        mapGroup.add(hcmueGroup);

        const nzPad = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.024, 2.85), blockMat);
        nzPad.position.set(3.25, 0.012, -2.65);
        mapGroup.add(nzPad);

        const nzGroup = new THREE.Group();
        nzGroup.position.set(3.15, 0.02, -2.65);
        const nzTower = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.55, 2.05), concreteMat);
        nzTower.position.y = 0.775;
        nzTower.castShadow = true;
        nzGroup.add(nzTower);
        const nzGlass = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.25, 1.65), mallGlassMat);
        nzGlass.position.set(-0.48, 0.72, 0);
        nzGroup.add(nzGlass);
        const nzSignMat = new THREE.MeshBasicMaterial({ map: nowzoneSignTex });
        const nzSign = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 1.25), [
            concreteMat,
            nzSignMat,
            concreteMat,
            concreteMat,
            concreteMat,
            concreteMat,
        ]);
        nzSign.position.set(-0.54, 1.15, 0);
        nzGroup.add(nzSign);
        const nzCanopy = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 1.05), pureWhiteMat);
        nzCanopy.position.set(-0.62, 0.07, 0.1);
        nzGroup.add(nzCanopy);
        mapGroup.add(nzGroup);

        const treePositions: [number, number][] = [
            [-4.5, -1.7],
            [-4.5, 0.55],
            [-4.6, 2.3],
            [-1.75, -1.45],
            [-1.85, 1.35],
            [2.15, -0.55],
            [2.35, 1.35],
            [2.45, 2.65],
            [4.15, -0.95],
        ];
        treePositions.forEach(([tx, tz], idx) => {
            const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.36, 8), trunkMat);
            trunk.position.set(tx, 0.18, tz);
            trunk.castShadow = true;
            mapGroup.add(trunk);
            const canopy = new THREE.Mesh(
                new THREE.SphereGeometry(0.28, 12, 10),
                idx % 2 === 0 ? greenMat : leafLightMat,
            );
            canopy.position.set(tx, 0.48, tz);
            canopy.castShadow = true;
            mapGroup.add(canopy);
        });

        const sakuraDarkMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.7 });
        const sakuraLightMat = new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.65 });
        const sakuraMidMat = new THREE.MeshStandardMaterial({ color: 0xf9a8d4, roughness: 0.68 });
        const sakuraBarkMat = new THREE.MeshStandardMaterial({ color: 0x5c3d2e, roughness: 0.85 });

        const sakuraPositions: [number, number, number][] = [
            [-5.65, -3.75, 1.05],
            [-5.55, -1.25, 0.92],
            [-5.75, 1.35, 1.0],
            [-5.45, 2.85, 0.88],
            [5.55, -3.65, 1.05],
            [5.45, -1.35, 0.95],
            [3.2, 0.45, 1.02],
            [5.4, 0.35, 0.98],
            [5.65, 2.15, 1.06],
            [2.85, 2.35, 0.9],
            [-4.65, 4.78, 0.86],
            [4.55, 4.78, 0.92],
        ];
        sakuraPositions.forEach(([sx, sz, sc], idx) => {
            const sg = new THREE.Group();
            sg.position.set(sx, 0.01, sz);
            sg.scale.setScalar(sc);

            const sTrunk = new THREE.Mesh(
                new THREE.CylinderGeometry(0.055, 0.08, 0.42, 8),
                sakuraBarkMat,
            );
            sTrunk.position.y = 0.21;
            sTrunk.castShadow = true;
            sg.add(sTrunk);

            const mainCanopy = new THREE.Mesh(
                new THREE.SphereGeometry(0.32, 12, 10),
                idx % 2 === 0 ? sakuraMidMat : sakuraLightMat,
            );
            mainCanopy.position.set(0, 0.56, 0);
            mainCanopy.castShadow = true;
            sg.add(mainCanopy);

            const subA = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), sakuraDarkMat);
            subA.position.set(0.18, 0.48, 0.12);
            sg.add(subA);

            const subB = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), sakuraLightMat);
            subB.position.set(-0.17, 0.5, -0.1);
            sg.add(subB);

            const petals = new THREE.Mesh(
                new THREE.CylinderGeometry(0.32, 0.32, 0.012, 12),
                sakuraLightMat,
            );
            petals.position.y = 0.008;
            sg.add(petals);

            mapGroup.add(sg);
        });

        const parkLawnMat = new THREE.MeshStandardMaterial({ color: 0xcbe4b4, roughness: 0.88 });
        const parkPathMat = new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.82 });
        const waterMat = new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            roughness: 0.18,
            metalness: 0.2,
        });
        const benchWoodMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.72 });

        const eastParkPad = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.024, 3.25), parkLawnMat);
        eastParkPad.position.set(4.15, 0.012, 1.35);
        mapGroup.add(eastParkPad);

        const parkCrossA = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.016, 0.36), parkPathMat);
        parkCrossA.position.set(4.15, 0.028, 1.35);
        mapGroup.add(parkCrossA);

        const parkCrossB = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.016, 2.85), parkPathMat);
        parkCrossB.position.set(4.15, 0.028, 1.35);
        mapGroup.add(parkCrossB);

        const fountainGroup = new THREE.Group();
        fountainGroup.position.set(4.15, 0.036, 1.35);
        const fBasin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.62, 0.68, 0.12, 20),
            pureWhiteMat,
        );
        fBasin.position.y = 0.06;
        fountainGroup.add(fBasin);
        const fWater = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.08, 20), waterMat);
        fWater.position.y = 0.09;
        fountainGroup.add(fWater);
        const fPillar = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.12, 0.34, 12),
            pureWhiteMat,
        );
        fPillar.position.y = 0.22;
        fountainGroup.add(fPillar);
        const fJet = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), waterMat);
        fJet.position.y = 0.42;
        fountainGroup.add(fJet);
        mapGroup.add(fountainGroup);

        [
            [3.25, 1.05, 0],
            [5.05, 1.65, Math.PI],
            [4.45, 0.45, Math.PI / 2],
        ].forEach(([bx, bz, brot]) => {
            const bench = new THREE.Group();
            bench.position.set(bx, 0.036, bz);
            bench.rotation.y = brot;
            const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.14), benchWoodMat);
            seat.position.y = 0.08;
            bench.add(seat);
            const back = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.03), benchWoodMat);
            back.position.set(0, 0.14, -0.06);
            bench.add(back);
            mapGroup.add(bench);
        });

        const cartGroup = new THREE.Group();
        cartGroup.position.set(2.85, 0.036, 1.9);
        cartGroup.rotation.y = 0.4;
        const cartBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.26), pureWhiteMat);
        cartBody.position.y = 0.14;
        cartBody.castShadow = true;
        cartGroup.add(cartBody);
        const cartAwning = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.07, 0.32), pinRedMat);
        cartAwning.position.y = 0.38;
        cartGroup.add(cartAwning);
        [-0.18, 0.18].forEach((px) => {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 6), goldMat);
            pole.position.set(px, 0.28, 0.1);
            cartGroup.add(pole);
        });
        mapGroup.add(cartGroup);

        const westGardenPad = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.02, 7.6), parkLawnMat);
        westGardenPad.position.set(-5.7, 0.01, -0.65);
        mapGroup.add(westGardenPad);

        const flowerColors = [0xf43f5e, 0xfbbf24, 0xa855f7, 0xf97316];
        [
            [-5.35, -2.55],
            [-5.35, -0.15],
            [-5.35, 2.05],
            [2.4, 0.1],
            [5.75, 1.35],
        ].forEach(([fx, fz], idx) => {
            const fBed = new THREE.Mesh(
                new THREE.BoxGeometry(0.34, 0.08, 0.34),
                new THREE.MeshStandardMaterial({
                    color: flowerColors[idx % flowerColors.length],
                    roughness: 0.7,
                }),
            );
            fBed.position.set(fx, 0.05, fz);
            mapGroup.add(fBed);
        });

        const routeConfigs = [
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-2.45, 0.18, -2.75),
                    new THREE.Vector3(-1.72, 0.18, -2.1),
                    new THREE.Vector3(-1.62, 0.18, -0.85),
                    new THREE.Vector3(-1.82, 0.18, -0.35),
                ]),
                color: 0xf59e0b,
            },
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-3.25, 0.18, 1.95),
                    new THREE.Vector3(-3.08, 0.18, 1.15),
                    new THREE.Vector3(-2.92, 0.18, 0.35),
                    new THREE.Vector3(-2.75, 0.18, -0.15),
                ]),
                color: 0x0284c7,
            },
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(2.25, 0.18, -2.45),
                    new THREE.Vector3(1.65, 0.94, -2.25),
                    new THREE.Vector3(0.25, 0.96, -2.25),
                    new THREE.Vector3(-1.18, 0.94, -2.25),
                    new THREE.Vector3(-1.55, 0.18, -1.35),
                    new THREE.Vector3(-1.85, 0.18, -0.45),
                ]),
                color: 0xe11d48,
            },
        ];

        const routeArrows: Array<{
            mesh: THREE.Group;
            curve: THREE.CatmullRomCurve3;
            offset: number;
        }> = [];
        const arrowHeadGeo = new THREE.ConeGeometry(0.15, 0.34, 4);
        const arrowRimGeo = new THREE.SphereGeometry(0.08, 10, 10);
        const arrowWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const upVec = new THREE.Vector3(0, 1, 0);

        routeConfigs.forEach((rc) => {
            const dotCount = 16;
            const dotMat = new THREE.MeshBasicMaterial({
                color: rc.color,
                transparent: true,
                opacity: 0.72,
            });
            const dotGeo = new THREE.SphereGeometry(0.055, 8, 8);
            for (let i = 0; i <= dotCount; i++) {
                const dot = new THREE.Mesh(dotGeo, dotMat);
                dot.position.copy(rc.curve.getPointAt(i / dotCount));
                mapGroup.add(dot);
            }

            const headMat = new THREE.MeshBasicMaterial({ color: rc.color });
            [0, 0.33, 0.66].forEach((offset) => {
                const nav = new THREE.Group();
                const cone = new THREE.Mesh(arrowHeadGeo, headMat);
                cone.scale.set(1, 1, 0.55);
                nav.add(cone);
                const core = new THREE.Mesh(arrowRimGeo, arrowWhiteMat);
                core.position.y = -0.06;
                nav.add(core);
                mapGroup.add(nav);
                routeArrows.push({ mesh: nav, curve: rc.curve, offset });
            });
        });

        const labels = [
            {
                ...createCrispLabel(
                    'THPT Chuyên Lê Hồng Phong',
                    '★ Highly rcm · Gửi xe',
                    '#fef3c7',
                    '#1b222c',
                    '#d99b26',
                    2.75,
                ),
                pos: [-3.1, 1.85, -3.2] as [number, number, number],
            },
            {
                ...createCrispLabel(
                    'ĐH Khoa học Tự nhiên',
                    'Điểm đến · 227 Nguyễn Văn Cừ',
                    '#0b58c8',
                    '#ffffff',
                    '#1b222c',
                    2.85,
                ),
                pos: [-2.75, 2.45, -0.35] as [number, number, number],
            },
            {
                ...createCrispLabel(
                    'ĐH Sư phạm TP.HCM',
                    'Có đường thông sau bãi xe',
                    '#ffffff',
                    '#0b58c8',
                    '#0284c7',
                    2.55,
                ),
                pos: [-3.35, 1.5, 2.45] as [number, number, number],
            },
            {
                ...createCrispLabel(
                    'TTTM Nowzone',
                    'Qua cầu vượt đi bộ',
                    '#ffffff',
                    '#1b222c',
                    '#e11d48',
                    2.3,
                ),
                pos: [3.15, 2.2, -2.65] as [number, number, number],
            },
            {
                ...createCrispLabel('Cầu vượt đi bộ', null, '#eef4fd', '#0b58c8', '#0b58c8', 1.85),
                pos: [0.25, 1.38, -2.25] as [number, number, number],
            },
            {
                ...createCrispLabel('Đ. Nguyễn Văn Cừ', null, '#1b222c', '#faf6ee', '#1b222c', 2.0),
                pos: [0.65, 0.42, 1.65] as [number, number, number],
            },
            {
                ...createCrispLabel(
                    'Đ. An Dương Vương',
                    null,
                    '#1b222c',
                    '#faf6ee',
                    '#1b222c',
                    2.15,
                ),
                pos: [-1.8, 0.42, 4.15] as [number, number, number],
            },
        ];
        labels.forEach((lb) => {
            lb.sprite.position.set(...lb.pos);
            mapGroup.add(lb.sprite);
        });

        const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
        const redLampOff = new THREE.MeshBasicMaterial({ color: 0x450a0a });
        const yellowLampOff = new THREE.MeshBasicMaterial({ color: 0x422006 });
        const greenLampOff = new THREE.MeshBasicMaterial({ color: 0x052e16 });

        const nvcRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
        const nvcYellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        const nvcGreenMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
        const advRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
        const advYellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        const advGreenMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });

        const trafficLights: Array<{
            axis: 'nvc' | 'adv';
            rMesh: THREE.Mesh;
            yMesh: THREE.Mesh;
            gMesh: THREE.Mesh;
        }> = [];

        const lightSpecs: Array<{
            x: number;
            z: number;
            rotY: number;
            axis: 'nvc' | 'adv';
        }> = [
            { x: -1.25, z: 3.15, rotY: 0, axis: 'nvc' },
            { x: 1.75, z: 4.55, rotY: Math.PI, axis: 'nvc' },
            { x: 1.75, z: 3.15, rotY: -Math.PI / 2, axis: 'adv' },
            { x: -1.25, z: 4.55, rotY: Math.PI / 2, axis: 'adv' },
        ];

        lightSpecs.forEach((ls) => {
            const tl = new THREE.Group();
            tl.position.set(ls.x, 0.04, ls.z);
            tl.rotation.y = ls.rotY;

            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.62, 8), poleMat);
            post.position.y = 0.31;
            tl.add(post);

            const box = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.08), poleMat);
            box.position.y = 0.62;
            tl.add(box);

            const rMesh = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), redLampOff);
            rMesh.position.set(0, 0.68, 0.045);
            tl.add(rMesh);

            const yMesh = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), yellowLampOff);
            yMesh.position.set(0, 0.62, 0.045);
            tl.add(yMesh);

            const gMesh = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), greenLampOff);
            gMesh.position.set(0, 0.56, 0.045);
            tl.add(gMesh);

            mapGroup.add(tl);
            trafficLights.push({ axis: ls.axis, rMesh, yMesh, gMesh });
        });

        const carColors = [0xef4444, 0x3b82f6, 0xfaf6ee, 0xf59e0b, 0x10b981];
        const buildCar = (color: number) => {
            const car = new THREE.Group();
            const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.4 });
            const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.38), bodyMat);
            body.position.y = 0.06;
            body.castShadow = true;
            car.add(body);
            const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.22), glassMat);
            cabin.position.set(0, 0.14, -0.02);
            car.add(cabin);
            return car;
        };

        const buildMotorbike = (color: number) => {
            const bike = new THREE.Group();
            const bMat = new THREE.MeshStandardMaterial({ color, roughness: 0.5 });
            const frame = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.2), bMat);
            frame.position.y = 0.05;
            bike.add(frame);
            const rider = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.09), blueMat);
            rider.position.set(0, 0.14, -0.01);
            bike.add(rider);
            const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), pureWhiteMat);
            helmet.position.set(0, 0.24, 0);
            bike.add(helmet);
            return bike;
        };

        const vehicles: Array<{
            mesh: THREE.Group;
            road: 'nvc' | 'adv';
            laneOffset: number;
            dir: 1 | -1;
            speed: number;
            pos: number;
        }> = [
            {
                mesh: buildCar(carColors[0]),
                road: 'nvc',
                laneOffset: -0.28,
                dir: 1,
                speed: 1.5,
                pos: -3.8,
            },
            {
                mesh: buildCar(carColors[1]),
                road: 'nvc',
                laneOffset: 0.28,
                dir: -1,
                speed: 1.7,
                pos: 1.6,
            },
            {
                mesh: buildCar(carColors[2]),
                road: 'nvc',
                laneOffset: -0.28,
                dir: 1,
                speed: 1.4,
                pos: 2.2,
            },
            {
                mesh: buildMotorbike(carColors[3]),
                road: 'nvc',
                laneOffset: -1.07,
                dir: 1,
                speed: 1.9,
                pos: -2.1,
            },
            {
                mesh: buildMotorbike(carColors[4]),
                road: 'nvc',
                laneOffset: -1.07,
                dir: 1,
                speed: 1.6,
                pos: 3.2,
            },
            {
                mesh: buildMotorbike(carColors[0]),
                road: 'nvc',
                laneOffset: 1.07,
                dir: -1,
                speed: 1.85,
                pos: -0.8,
            },
            {
                mesh: buildMotorbike(carColors[1]),
                road: 'nvc',
                laneOffset: 1.07,
                dir: -1,
                speed: 1.65,
                pos: 4.0,
            },
            {
                mesh: buildCar(carColors[2]),
                road: 'adv',
                laneOffset: -0.22,
                dir: 1,
                speed: 1.55,
                pos: -4.5,
            },
            {
                mesh: buildCar(carColors[3]),
                road: 'adv',
                laneOffset: 0.22,
                dir: -1,
                speed: 1.45,
                pos: 3.4,
            },
            {
                mesh: buildMotorbike(carColors[4]),
                road: 'adv',
                laneOffset: -0.32,
                dir: 1,
                speed: 1.85,
                pos: -1.2,
            },
            {
                mesh: buildMotorbike(carColors[1]),
                road: 'adv',
                laneOffset: 0.32,
                dir: -1,
                speed: 1.75,
                pos: 5.1,
            },
        ];
        vehicles.forEach((v) => mapGroup.add(v.mesh));

        const shirtColors = [0xf4bd3e, 0x0b58c8, 0xe11d48, 0x10b981, 0xf97316];
        const walkers = routeConfigs.flatMap((rc, rIdx) =>
            [0.15, 0.52, 0.84].map((offset, wIdx) => {
                const ped = new THREE.Group();
                const shirtMat = new THREE.MeshStandardMaterial({
                    color: shirtColors[(rIdx + wIdx) % shirtColors.length],
                    roughness: 0.7,
                });
                const torso = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.06), shirtMat);
                torso.position.y = 0.12;
                ped.add(torso);
                const head = new THREE.Mesh(
                    new THREE.SphereGeometry(0.048, 8, 8),
                    new THREE.MeshStandardMaterial({ color: 0xf4cfb4, roughness: 0.7 }),
                );
                head.position.y = 0.23;
                ped.add(head);
                mapGroup.add(ped);
                return { mesh: ped, curve: rc.curve, offset, phase: rIdx + wIdx };
            }),
        );

        const onResize = () => {
            if (!container) return;
            const nw = container.clientWidth || 640;
            const nh = container.clientHeight || 320;
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh);
        };
        window.addEventListener('resize', onResize, { passive: true });

        let raf = 0;
        const clock = new THREE.Clock();

        const animate = () => {
            raf = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            controls.update();

            pinGroup.position.y = 1.65 + Math.sin(t * 2.6) * 0.09;
            pinGroup.rotation.y = t * 1.1;

            const pulseCycle = (t * 0.9) % 1;
            pinPulse.scale.setScalar(0.8 + pulseCycle * 1.15);
            pinPulseMat.opacity = (1 - pulseCycle) * 0.65;

            routeArrows.forEach((ra) => {
                const u = (t * 0.3 + ra.offset) % 1;
                const pos = ra.curve.getPointAt(u);
                const tan = ra.curve.getTangentAt(u).normalize();
                ra.mesh.position.copy(pos);
                ra.mesh.quaternion.setFromUnitVectors(upVec, tan);
            });

            const cycle = t % 10;
            const nvcState = cycle < 4.2 ? 'green' : cycle < 5.0 ? 'yellow' : 'red';
            const advState =
                cycle >= 5.0 && cycle < 9.2 ? 'green' : cycle >= 9.2 ? 'yellow' : 'red';
            trafficLights.forEach((tl) => {
                const st = tl.axis === 'nvc' ? nvcState : advState;
                tl.rMesh.material =
                    st === 'red' ? (tl.axis === 'nvc' ? nvcRedMat : advRedMat) : redLampOff;
                tl.yMesh.material =
                    st === 'yellow'
                        ? tl.axis === 'nvc'
                            ? nvcYellowMat
                            : advYellowMat
                        : yellowLampOff;
                tl.gMesh.material =
                    st === 'green' ? (tl.axis === 'nvc' ? nvcGreenMat : advGreenMat) : greenLampOff;
            });

            const mod = (n: number, m: number) => ((n % m) + m) % m;
            vehicles.forEach((v) => {
                if (v.road === 'nvc') {
                    const s = mod(v.pos + t * v.speed * v.dir + 4.9, 9.8) - 4.9;
                    v.mesh.position.set(0.25 + v.laneOffset, 0.08, s);
                    v.mesh.rotation.y = v.dir === 1 ? 0 : Math.PI;
                } else {
                    const s = mod(v.pos + t * v.speed * v.dir + 6.4, 12.8) - 6.4;
                    v.mesh.position.set(s, 0.06, 3.85 + v.laneOffset);
                    v.mesh.rotation.y = v.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
                }
            });

            walkers.forEach((wk) => {
                const u = (t * 0.14 + wk.offset) % 1;
                const pos = wk.curve.getPointAt(u);
                wk.mesh.position.set(
                    pos.x,
                    pos.y - 0.1 + Math.abs(Math.sin(t * 7 + wk.phase)) * 0.025,
                    pos.z,
                );
            });

            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', onResize);
            controls.dispose();

            hcmusSignTex.dispose();
            nowzoneSignTex.dispose();
            pinPulseGeo.dispose();
            pinPulseMat.dispose();
            labels.forEach((lb) => {
                lb.tex.dispose();
                lb.mat.dispose();
            });
            arrowHeadGeo.dispose();
            arrowRimGeo.dispose();
            arrowWhiteMat.dispose();

            mapGroup.traverse((obj) => {
                if (obj instanceof THREE.Mesh) {
                    obj.geometry.dispose();
                    if (Array.isArray(obj.material)) {
                        obj.material.forEach((m) => m.dispose());
                    } else {
                        obj.material.dispose();
                    }
                }
            });

            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div className="relative h-[280px] w-full overflow-hidden rounded-[10px] border-2 border-[#0B58C8]/28 bg-[#EEF5FF] sm:h-[340px]">
            <div
                ref={mountRef}
                className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
                aria-label="Bản đồ 3D khu vực ĐH Khoa học Tự nhiên và các điểm gửi xe"
            />
            <div className="pointer-events-auto absolute right-2.5 top-2.5 z-10 flex flex-col gap-1.5">
                <button
                    type="button"
                    onClick={() => zoomActionRef.current(0.8)}
                    aria-label="Phóng to bản đồ"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#0B58C8]/35 bg-[#FAF6EE]/92 text-[16px] font-bold text-[#1B222C] shadow-sm transition hover:bg-[#0B58C8] hover:text-white"
                >
                    +
                </button>
                <button
                    type="button"
                    onClick={() => zoomActionRef.current(1.25)}
                    aria-label="Thu nhỏ bản đồ"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#0B58C8]/35 bg-[#FAF6EE]/92 text-[16px] font-bold text-[#1B222C] shadow-sm transition hover:bg-[#0B58C8] hover:text-white"
                >
                    −
                </button>
                <button
                    type="button"
                    onClick={() => resetActionRef.current()}
                    aria-label="Đặt lại góc nhìn"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#0B58C8]/35 bg-[#FAF6EE]/92 text-[11px] font-bold text-[#0B58C8] shadow-sm transition hover:bg-[#0B58C8] hover:text-white"
                >
                    ↺
                </button>
            </div>
        </div>
    );
}
