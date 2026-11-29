'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { UI_COPY } from '@/lib/guests';

interface ClayEnvelope3DProps {
    guestName: string;
    isOpen: boolean;
    onOpen: () => void;
    onInteract?: () => void;
}

function makeRoundedRectShape(w: number, h: number, r: number) {
    const s = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
}

function makeFlapShape(w: number, h: number) {
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + 0.14, 0);
    s.lineTo(w / 2 - 0.14, 0);
    s.quadraticCurveTo(w / 2, 0, w / 2 - 0.08, -0.14);
    s.lineTo(0.22, -h + 0.14);
    s.quadraticCurveTo(0, -h - 0.04, -0.22, -h + 0.14);
    s.lineTo(-w / 2 + 0.08, -0.14);
    s.quadraticCurveTo(-w / 2, 0, -w / 2 + 0.14, 0);
    return s;
}

function createCardTexture(guestName: string): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#F7F2EA';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(33, 28, 23, 0.18)';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    ctx.fillStyle = '#0B58C8';
    ctx.font = '700 18px "Chakra Petch", "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(UI_COPY.cb1, 384, 92);

    ctx.fillStyle = '#1B222C';
    ctx.font = '700 44px "Chakra Petch", "Segoe UI", system-ui, sans-serif';
    ctx.fillText(UI_COPY.ct, 384, 174);

    ctx.fillStyle = '#0B58C8';
    if (guestName.length > 18) {
        ctx.font = '600 28px "Chakra Petch", "Segoe UI", system-ui, sans-serif';
        ctx.fillText(UI_COPY.ci.trim(), 384, 232);
        ctx.fillText(guestName, 384, 268);
    } else {
        ctx.font = '600 34px "Chakra Petch", "Segoe UI", system-ui, sans-serif';
        ctx.fillText(`${UI_COPY.ci}${guestName}`, 384, 250);
    }

    ctx.fillStyle = 'rgba(11, 88, 200, 0.28)';
    ctx.fillRect(344, 306, 80, 2);

    ctx.fillStyle = '#525D6D';
    ctx.font = '600 21px "Chakra Petch", "Segoe UI", system-ui, sans-serif';
    ctx.fillText(UI_COPY.ce, 384, 362);
    ctx.fillText(UI_COPY.cv, 384, 404);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
}

export function ClayEnvelope3D({ guestName, isOpen, onOpen, onInteract }: ClayEnvelope3DProps) {
    const mountRef = useRef<HTMLDivElement>(null);
    const openRef = useRef(isOpen);
    const onOpenRef = useRef(onOpen);
    const onInteractRef = useRef(onInteract);

    useEffect(() => {
        openRef.current = isOpen;
    }, [isOpen]);

    useEffect(() => {
        onOpenRef.current = onOpen;
    }, [onOpen]);

    useEffect(() => {
        onInteractRef.current = onInteract;
    }, [onInteract]);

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

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            36,
            container.clientWidth / Math.max(1, container.clientHeight),
            0.1,
            50,
        );
        camera.position.set(0, 0.25, 6.2);

        const hemi = new THREE.HemisphereLight(0xfffaf3, 0xd8cbb8, 1.4);
        scene.add(hemi);

        const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.45);
        keyLight.position.set(-3.5, 4.5, 5.0);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.radius = 4;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xe08a5c, 0.45);
        rimLight.position.set(3.5, -1.5, 2.5);
        scene.add(rimLight);

        const shadowPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(12, 12),
            new THREE.ShadowMaterial({ opacity: 0.14, color: 0x211c17 }),
        );
        shadowPlane.position.set(0, -1.42, -0.5);
        shadowPlane.rotation.x = -Math.PI / 2.2;
        shadowPlane.receiveShadow = true;
        scene.add(shadowPlane);

        const root = new THREE.Group();
        scene.add(root);

        const paperBackMat = new THREE.MeshPhysicalMaterial({
            color: 0xe6dac7,
            roughness: 0.72,
            metalness: 0,
            sheen: 0.18,
            sheenColor: new THREE.Color(0xfffaf3),
        });

        const paperPocketMat = new THREE.MeshPhysicalMaterial({
            color: 0xeee5d7,
            roughness: 0.7,
            metalness: 0,
            sheen: 0.2,
            sheenColor: new THREE.Color(0xfffaf3),
        });

        const paperFlapMat = new THREE.MeshPhysicalMaterial({
            color: 0xf2eadc,
            roughness: 0.68,
            metalness: 0,
            sheen: 0.22,
            sheenColor: new THREE.Color(0xfffaf3),
        });

        const backGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(2.9, 1.9, 0.14), {
            depth: 0.06,
            bevelEnabled: true,
            bevelThickness: 0.04,
            bevelSize: 0.04,
            bevelSegments: 4,
        });
        backGeo.center();
        const backMesh = new THREE.Mesh(backGeo, paperBackMat);
        backMesh.position.z = -0.05;
        backMesh.castShadow = true;
        backMesh.receiveShadow = true;
        root.add(backMesh);

        const frontGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(2.9, 1.45, 0.14), {
            depth: 0.06,
            bevelEnabled: true,
            bevelThickness: 0.04,
            bevelSize: 0.04,
            bevelSegments: 4,
        });
        frontGeo.center();
        const frontMesh = new THREE.Mesh(frontGeo, paperPocketMat);
        frontMesh.position.set(0, -0.22, 0.13);
        frontMesh.castShadow = true;
        frontMesh.receiveShadow = true;
        root.add(frontMesh);

        const cardTex = createCardTexture(guestName);
        const cardMat = new THREE.MeshPhysicalMaterial({
            map: cardTex,
            roughness: 0.65,
            metalness: 0,
        });
        const cardEdgeMat = new THREE.MeshPhysicalMaterial({
            color: 0xf7f2ea,
            roughness: 0.7,
        });
        const cardGeo = new THREE.BoxGeometry(2.55, 1.7, 0.04);
        const cardMesh = new THREE.Mesh(cardGeo, [
            cardEdgeMat,
            cardEdgeMat,
            cardEdgeMat,
            cardEdgeMat,
            cardMat,
            cardEdgeMat,
        ]);
        cardMesh.position.set(0, -0.05, 0.04);
        cardMesh.castShadow = true;
        root.add(cardMesh);

        const flapPivot = new THREE.Group();
        flapPivot.position.set(0, 0.94, 0.18);
        root.add(flapPivot);

        const flapGeo = new THREE.ExtrudeGeometry(makeFlapShape(2.86, 1.18), {
            depth: 0.03,
            bevelEnabled: true,
            bevelThickness: 0.03,
            bevelSize: 0.03,
            bevelSegments: 3,
        });
        const flapMesh = new THREE.Mesh(flapGeo, paperFlapMat);
        flapMesh.position.z = -0.015;
        flapMesh.castShadow = true;
        flapPivot.add(flapMesh);

        const sealGroup = new THREE.Group();
        sealGroup.position.set(0, -0.96, 0.07);
        flapPivot.add(sealGroup);

        const waxMat = new THREE.MeshPhysicalMaterial({
            color: 0x9e1f28,
            roughness: 0.42,
            sheen: 0.35,
            sheenColor: new THREE.Color(0xffb8b8),
        });
        const ivoryStampMat = new THREE.MeshPhysicalMaterial({
            color: 0xfaf6ee,
            roughness: 0.55,
        });

        const sealDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.075, 24), waxMat);
        sealDisc.rotation.x = Math.PI / 2;
        sealDisc.castShadow = true;
        sealGroup.add(sealDisc);

        const blobGeo = new THREE.SphereGeometry(0.075, 10, 10);
        const blobAngles = [0.2, 1.3, 2.4, 3.6, 4.7, 5.5];
        blobAngles.forEach((ang, idx) => {
            const r = 0.25 + (idx % 2) * 0.03;
            const blob = new THREE.Mesh(blobGeo, waxMat);
            blob.scale.set(1.1, 0.9, 0.55);
            blob.position.set(Math.cos(ang) * r, Math.sin(ang) * r, -0.005);
            sealGroup.add(blob);
        });

        const sealRim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 10, 24), waxMat);
        sealRim.position.z = 0.038;
        sealGroup.add(sealRim);

        const sealIvoryBacking = new THREE.Mesh(
            new THREE.CylinderGeometry(0.185, 0.185, 0.025, 24),
            ivoryStampMat,
        );
        sealIvoryBacking.rotation.x = Math.PI / 2;
        sealIvoryBacking.position.z = 0.036;
        sealGroup.add(sealIvoryBacking);

        const sealLogoTex = new THREE.TextureLoader().load('/images/hcmus-logo.png');
        sealLogoTex.colorSpace = THREE.SRGBColorSpace;
        const sealLogoGeo = new THREE.CircleGeometry(0.16, 24);
        const sealLogoMat = new THREE.MeshBasicMaterial({
            map: sealLogoTex,
            transparent: true,
        });
        const sealLogo = new THREE.Mesh(sealLogoGeo, sealLogoMat);
        sealLogo.position.z = 0.052;
        sealGroup.add(sealLogo);

        sealGroup.position.set(0, -0.96, 0.14);

        const planeTopMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: 0xf1f5f9,
            emissiveIntensity: 0.25,
            roughness: 0.45,
            flatShading: true,
            transparent: true,
            opacity: 0.95,
            side: THREE.DoubleSide,
        });
        const planeFoldMat = new THREE.MeshStandardMaterial({
            color: 0xdbe4f0,
            roughness: 0.55,
            flatShading: true,
            transparent: true,
            opacity: 0.95,
            side: THREE.DoubleSide,
        });

        const wingGeo = new THREE.BufferGeometry();
        wingGeo.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(
                [
                    0, 0.24, 0, -0.18, -0.14, 0.05, 0, -0.08, 0.02, 0, 0.24, 0, 0, -0.08, 0.02,
                    0.18, -0.14, 0.05,
                ],
                3,
            ),
        );
        wingGeo.computeVertexNormals();

        const keelGeo = new THREE.BufferGeometry();
        keelGeo.setAttribute(
            'position',
            new THREE.Float32BufferAttribute([0, 0.24, 0, 0, -0.08, 0.02, 0, -0.12, -0.09], 3),
        );
        keelGeo.computeVertexNormals();

        const flightCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(2.1, 1.05, 0.95),
            new THREE.Vector3(0.9, 0.58, 1.48),
            new THREE.Vector3(-0.35, 0.05, 1.62),
            new THREE.Vector3(-1.55, -0.45, 1.25),
            new THREE.Vector3(-2.35, -0.82, 0.85),
        ]);

        const planesGroup = new THREE.Group();
        root.add(planesGroup);

        const paperPlanes = [0, 0.33, 0.66].map((offset) => {
            const plane = new THREE.Group();
            plane.add(new THREE.Mesh(wingGeo, planeTopMat));
            plane.add(new THREE.Mesh(keelGeo, planeFoldMat));
            plane.scale.setScalar(1.05);
            planesGroup.add(plane);
            return { group: plane, offset };
        });

        const ribbonMat = new THREE.MeshPhysicalMaterial({
            color: 0xb9292f,
            roughness: 0.48,
            sheen: 0.3,
            sheenColor: new THREE.Color(0xffd6d6),
            transparent: true,
            opacity: 1,
        });
        const ribbonGoldMat = new THREE.MeshPhysicalMaterial({
            color: 0xf4bd3e,
            roughness: 0.38,
            metalness: 0.15,
            transparent: true,
            opacity: 1,
        });

        const ribbonGroup = new THREE.Group();
        root.add(ribbonGroup);

        const ribbonH = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.16, 0.36), ribbonMat);
        ribbonH.position.set(0, -0.02, 0.04);
        ribbonGroup.add(ribbonH);

        const ribbonV = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.02, 0.38), ribbonMat);
        ribbonV.position.set(0, 0, 0.04);
        ribbonGroup.add(ribbonV);

        const bowGroup = new THREE.Group();
        bowGroup.position.set(0, -0.02, 0.21);
        ribbonGroup.add(bowGroup);

        const bowKnot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.09), ribbonMat);
        bowGroup.add(bowKnot);

        const loopGeo = new THREE.TorusGeometry(0.18, 0.055, 8, 16);
        const loopL = new THREE.Mesh(loopGeo, ribbonMat);
        loopL.position.set(-0.26, 0.08, 0);
        loopL.rotation.set(0.2, 0.2, 0.45);
        bowGroup.add(loopL);

        const loopR = new THREE.Mesh(loopGeo, ribbonMat);
        loopR.position.set(0.2, 0.06, 0);
        loopR.rotation.set(0.2, -0.2, -0.45);
        bowGroup.add(loopR);

        const tailGeo = new THREE.BoxGeometry(0.1, 0.34, 0.04);
        const tailL = new THREE.Mesh(tailGeo, ribbonMat);
        tailL.position.set(-0.12, -0.22, -0.01);
        tailL.rotation.z = -0.35;
        bowGroup.add(tailL);

        const tailR = new THREE.Mesh(tailGeo, ribbonMat);
        tailR.position.set(0.12, -0.22, -0.01);
        tailR.rotation.z = 0.35;
        bowGroup.add(tailR);

        const pointerTarget = { x: 0, y: 0 };
        const pointerCurr = { x: 0, y: 0 };
        let isDragging = false;
        let dragDistance = 0;
        let lastClientX = 0;
        let lastClientY = 0;
        let targetUserYaw = 0;
        let targetUserPitch = 0;
        let currentUserYaw = 0;
        let currentUserPitch = 0;
        let accumulatedSpin = 0;

        const onWindowPointerMove = (e: PointerEvent) => {
            const rect = container.getBoundingClientRect();
            pointerTarget.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
            pointerTarget.y = -((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        };
        window.addEventListener('pointermove', onWindowPointerMove, { passive: true });

        const onContainerPointerDown = (e: PointerEvent) => {
            if (openRef.current) return;
            onInteractRef.current?.();
            if (noMotion) {
                onOpenRef.current();
                return;
            }
            isDragging = true;
            dragDistance = 0;
            lastClientX = e.clientX;
            lastClientY = e.clientY;
            try {
                container.setPointerCapture(e.pointerId);
            } catch {}
        };

        const onContainerPointerMove = (e: PointerEvent) => {
            if (!isDragging || openRef.current) return;
            const dx = e.clientX - lastClientX;
            const dy = e.clientY - lastClientY;
            lastClientX = e.clientX;
            lastClientY = e.clientY;
            const step = Math.hypot(dx, dy);
            dragDistance += step;
            targetUserYaw += dx * 0.014;
            targetUserPitch = THREE.MathUtils.clamp(targetUserPitch + dy * 0.008, -0.48, 0.48);
            accumulatedSpin += step * 0.011;
        };

        const onContainerPointerUp = (e: PointerEvent) => {
            if (!isDragging) return;
            isDragging = false;
            try {
                if (container.hasPointerCapture(e.pointerId)) {
                    container.releasePointerCapture(e.pointerId);
                }
            } catch {}
            if (dragDistance < 8 && !openRef.current) {
                targetUserYaw += 0.72;
                accumulatedSpin += 0.45;
            }
        };

        container.addEventListener('pointerdown', onContainerPointerDown);
        container.addEventListener('pointermove', onContainerPointerMove);
        container.addEventListener('pointerup', onContainerPointerUp);
        container.addEventListener('pointercancel', onContainerPointerUp);

        const onResize = () => {
            if (!container) return;
            const w = container.clientWidth;
            const h = Math.max(1, container.clientHeight);
            camera.aspect = w / h;
            camera.position.z = w < 460 ? 7.6 : 6.2;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        onResize();
        window.addEventListener('resize', onResize, { passive: true });

        let openProgress = openRef.current ? 1 : 0;
        let unwrapProgress = openRef.current ? 1 : 0;
        let lastTime = performance.now();
        let elapsed = 0;
        let raf = 0;

        const animate = (now: number) => {
            raf = requestAnimationFrame(animate);
            const dt = Math.min(0.05, (now - lastTime) / 1000);
            lastTime = now;

            if (!noMotion) {
                elapsed += dt;
                pointerCurr.x += (pointerTarget.x - pointerCurr.x) * 0.07;
                pointerCurr.y += (pointerTarget.y - pointerCurr.y) * 0.07;
            }

            const targetUnwrap = openRef.current ? 1 : Math.min(1, accumulatedSpin / 1.45);
            unwrapProgress += (targetUnwrap - unwrapProgress) * Math.min(1, dt * 6.5);

            if (!openRef.current && unwrapProgress >= 0.96) {
                onOpenRef.current();
            }

            const ribbonFade = Math.max(0, 1 - Math.max(0, (unwrapProgress - 0.58) / 0.42));
            ribbonMat.opacity = ribbonFade;
            ribbonGoldMat.opacity = ribbonFade;
            ribbonGroup.visible = ribbonFade > 0.02;

            const planeFade = noMotion ? 0 : Math.max(0, 1 - Math.max(0, unwrapProgress * 1.8));
            planeTopMat.opacity = planeFade * 0.95;
            planeFoldMat.opacity = planeFade * 0.95;
            planesGroup.visible = planeFade > 0.02;
            if (planesGroup.visible) {
                const upVec = new THREE.Vector3(0, 1, 0);
                paperPlanes.forEach((p) => {
                    const u = (elapsed * 0.32 + p.offset) % 1;
                    const pos = flightCurve.getPointAt(u);
                    const tan = flightCurve.getTangentAt(u).normalize();
                    p.group.position.copy(pos);
                    p.group.quaternion.setFromUnitVectors(upVec, tan);
                    p.group.rotateY(0.35);
                    const edgeFade = Math.sin(u * Math.PI);
                    p.group.scale.setScalar(0.55 + edgeFade * 0.65);
                });
            }

            const easeUnwrap = unwrapProgress * unwrapProgress * (3 - 2 * unwrapProgress);
            bowGroup.scale.setScalar(1 + easeUnwrap * 0.36);
            bowGroup.position.set(0, -0.02 + easeUnwrap * 0.35, 0.21 + easeUnwrap * 0.55);
            bowGroup.rotation.set(-easeUnwrap * 0.35, easeUnwrap * 0.5, easeUnwrap * 0.9);
            loopL.position.x = -0.26 - easeUnwrap * 0.18;
            loopR.position.x = 0.26 + easeUnwrap * 0.18;
            tailL.position.set(-0.18 - easeUnwrap * 0.14, -0.26 - easeUnwrap * 0.14, -0.01);
            tailR.position.set(0.18 + easeUnwrap * 0.14, -0.26 - easeUnwrap * 0.14, -0.01);

            ribbonH.scale.set(1 + easeUnwrap * 0.08, 1, 1 + easeUnwrap * 0.35);
            ribbonH.position.y = -0.02 - easeUnwrap * 0.45;
            ribbonV.scale.set(1, 1 + easeUnwrap * 0.08, 1 + easeUnwrap * 0.35);
            ribbonV.position.x = easeUnwrap * 0.42;

            const targetOpen = openRef.current ? 1 : 0;
            openProgress += (targetOpen - openProgress) * Math.min(1, dt * 4.4);

            const flapEase = Math.min(1, openProgress * 1.45);
            flapPivot.rotation.x = flapEase * (Math.PI * 0.92);
            flapPivot.position.z = flapEase > 0.45 ? -0.14 : 0.18;
            sealGroup.scale.setScalar(Math.max(0.001, 1 - flapEase * 1.6));

            const cardEase = Math.max(0, (openProgress - 0.22) / 0.78);
            const smoothCard = cardEase * cardEase * (3 - 2 * cardEase);
            cardMesh.position.y = -0.05 + smoothCard * 1.25;
            cardMesh.position.z = 0.04 + smoothCard * 0.45;
            cardMesh.rotation.x = -smoothCard * 0.12;

            if (openRef.current) {
                const nearestZero = Math.round(targetUserYaw / (Math.PI * 2)) * (Math.PI * 2);
                targetUserYaw += (nearestZero - targetUserYaw) * Math.min(1, dt * 5.5);
                targetUserPitch += (0 - targetUserPitch) * Math.min(1, dt * 5.5);
            } else if (!isDragging) {
                targetUserPitch *= 0.96;
            }
            currentUserYaw += (targetUserYaw - currentUserYaw) * Math.min(1, dt * 9);
            currentUserPitch += (targetUserPitch - currentUserPitch) * Math.min(1, dt * 9);

            const floatY = noMotion ? 0 : Math.sin(elapsed * 1.4) * 0.05;
            root.position.y = floatY - smoothCard * 0.25;
            root.rotation.y =
                currentUserYaw + pointerCurr.x * 0.14 + Math.sin(elapsed * 0.65) * 0.03;
            root.rotation.x = currentUserPitch - pointerCurr.y * 0.08 + 0.07;

            renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(raf);
            mq.removeEventListener('change', onMq);
            window.removeEventListener('pointermove', onWindowPointerMove);
            container.removeEventListener('pointerdown', onContainerPointerDown);
            container.removeEventListener('pointermove', onContainerPointerMove);
            container.removeEventListener('pointerup', onContainerPointerUp);
            container.removeEventListener('pointercancel', onContainerPointerUp);
            window.removeEventListener('resize', onResize);
            cardTex.dispose();
            backGeo.dispose();
            frontGeo.dispose();
            cardGeo.dispose();
            flapGeo.dispose();
            loopGeo.dispose();
            tailGeo.dispose();
            blobGeo.dispose();
            sealLogoGeo.dispose();
            sealLogoTex.dispose();
            sealLogoMat.dispose();
            wingGeo.dispose();
            keelGeo.dispose();
            planeTopMat.dispose();
            planeFoldMat.dispose();
            waxMat.dispose();
            ivoryStampMat.dispose();
            ribbonMat.dispose();
            ribbonGoldMat.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, [guestName]);

    return (
        <div
            ref={mountRef}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !isOpen) {
                    e.preventDefault();
                    onOpen();
                }
            }}
            aria-label="Xoay hoặc chạm để mở nơ phong bì"
            className="relative h-[300px] w-full max-w-[460px] cursor-grab touch-none select-none outline-none active:cursor-grabbing focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-[#0B58C8] sm:h-[360px] lg:h-[430px] lg:max-w-[560px] xl:h-[480px] xl:max-w-[640px] 2xl:h-[520px] 2xl:max-w-[700px]"
        />
    );
}
