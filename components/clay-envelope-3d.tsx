'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { UI_COPY } from '@/lib/guests';

interface ClayEnvelope3DProps {
    guestName: string;
    isOpen: boolean;
    onOpen: () => void;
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

export function ClayEnvelope3D({ guestName, isOpen, onOpen }: ClayEnvelope3DProps) {
    const mountRef = useRef<HTMLDivElement>(null);
    const openRef = useRef(isOpen);
    const onOpenRef = useRef(onOpen);

    useEffect(() => {
        openRef.current = isOpen;
    }, [isOpen]);

    useEffect(() => {
        onOpenRef.current = onOpen;
    }, [onOpen]);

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

        const sealDisc = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.26, 0.07, 24),
            new THREE.MeshPhysicalMaterial({ color: 0xb4532a, roughness: 0.52, sheen: 0.2 }),
        );
        sealDisc.rotation.x = Math.PI / 2;
        sealDisc.castShadow = true;
        sealGroup.add(sealDisc);

        const sealGem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.11, 0.05, 20),
            new THREE.MeshPhysicalMaterial({ color: 0xe08a5c, roughness: 0.48 }),
        );
        sealGem.rotation.x = Math.PI / 2;
        sealGem.position.z = 0.03;
        sealGroup.add(sealGem);

        const pointerTarget = { x: 0, y: 0 };
        const pointerCurr = { x: 0, y: 0 };
        const onPointerMove = (e: PointerEvent) => {
            const rect = container.getBoundingClientRect();
            pointerTarget.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
            pointerTarget.y = -((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        };
        window.addEventListener('pointermove', onPointerMove, { passive: true });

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

            const targetOpen = openRef.current ? 1 : 0;
            openProgress += (targetOpen - openProgress) * Math.min(1, dt * 4.8);

            const flapEase = Math.min(1, openProgress * 1.45);
            flapPivot.rotation.x = flapEase * (Math.PI * 0.92);
            flapPivot.position.z = flapEase > 0.45 ? -0.14 : 0.18;
            sealGroup.scale.setScalar(Math.max(0.001, 1 - flapEase * 1.6));

            const cardEase = Math.max(0, (openProgress - 0.22) / 0.78);
            const smoothCard = cardEase * cardEase * (3 - 2 * cardEase);
            cardMesh.position.y = -0.05 + smoothCard * 1.25;
            cardMesh.position.z = 0.04 + smoothCard * 0.45;
            cardMesh.rotation.x = -smoothCard * 0.12;

            const floatY = noMotion ? 0 : Math.sin(elapsed * 1.4) * 0.05;
            root.position.y = floatY - smoothCard * 0.25;
            root.rotation.y = pointerCurr.x * 0.16 + Math.sin(elapsed * 0.65) * 0.035;
            root.rotation.x = -pointerCurr.y * 0.09 + 0.07;

            renderer.render(scene, camera);
        };
        raf = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(raf);
            mq.removeEventListener('change', onMq);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('resize', onResize);
            cardTex.dispose();
            backGeo.dispose();
            frontGeo.dispose();
            cardGeo.dispose();
            flapGeo.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, [guestName]);

    return (
        <div
            ref={mountRef}
            onClick={() => {
                if (!isOpen) onOpenRef.current();
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !isOpen) {
                    e.preventDefault();
                    onOpen();
                }
            }}
            aria-label="Chạm để mở phong bì"
            className="relative h-[290px] w-full max-w-[460px] cursor-pointer touch-manipulation select-none outline-none focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-[#B4532A] sm:h-[340px] lg:h-[410px] lg:max-w-[560px] xl:h-[460px] xl:max-w-[640px] 2xl:h-[500px] 2xl:max-w-[700px]"
        />
    );
}
