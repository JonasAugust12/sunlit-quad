'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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

    ctx.fillStyle = '#FAFBFD';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#CFD9E6';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(24, 24, canvas.width - 48, canvas.height - 48, 28);
    ctx.stroke();

    ctx.fillStyle = '#EDC064';
    ctx.beginPath();
    ctx.roundRect(264, 68, 240, 44, 22);
    ctx.fill();

    ctx.fillStyle = '#1A2234';
    ctx.font = '800 18px Nunito, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CLASS OF 2026', 384, 91);

    ctx.fillStyle = '#1A2234';
    ctx.font = '900 46px Nunito, system-ui, sans-serif';
    ctx.fillText('Thư Mời Tốt Nghiệp', 384, 178);

    ctx.fillStyle = '#1E3A5F';
    if (guestName.length > 18) {
        ctx.font = '800 28px Nunito, system-ui, sans-serif';
        ctx.fillText('Thân mời', 384, 232);
        ctx.fillText(guestName, 384, 268);
    } else {
        ctx.font = '800 36px Nunito, system-ui, sans-serif';
        ctx.fillText(`Thân mời ${guestName}`, 384, 250);
    }

    ctx.fillStyle = '#E39682';
    ctx.beginPath();
    ctx.arc(384, 305, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4F5B70';
    ctx.font = '700 24px Nunito, system-ui, sans-serif';
    ctx.fillText('10:30 – 12:00 · 06/12/2026', 384, 362);
    ctx.font = '600 20px Nunito, system-ui, sans-serif';
    ctx.fillText('ĐH Khoa học Tự nhiên · 227 Nguyễn Văn Cừ', 384, 404);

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

        const hemi = new THREE.HemisphereLight(0xffffff, 0xc9d6e8, 1.35);
        scene.add(hemi);

        const keyLight = new THREE.DirectionalLight(0xfff9f0, 1.45);
        keyLight.position.set(-3.5, 4.5, 5.0);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.radius = 4;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x9ec5e8, 0.55);
        rimLight.position.set(3.5, -1.5, 2.5);
        scene.add(rimLight);

        const shadowPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(12, 12),
            new THREE.ShadowMaterial({ opacity: 0.14, color: 0x1e3a5f }),
        );
        shadowPlane.position.set(0, -1.42, -0.5);
        shadowPlane.rotation.x = -Math.PI / 2.2;
        shadowPlane.receiveShadow = true;
        scene.add(shadowPlane);

        const root = new THREE.Group();
        scene.add(root);

        const clayBodyMat = new THREE.MeshPhysicalMaterial({
            color: 0x9ec5e8,
            roughness: 0.62,
            metalness: 0,
            sheen: 0.25,
            sheenColor: new THREE.Color(0xffffff),
        });

        const clayPocketMat = new THREE.MeshPhysicalMaterial({
            color: 0xb6d4ee,
            roughness: 0.6,
            metalness: 0,
            sheen: 0.25,
            sheenColor: new THREE.Color(0xffffff),
        });

        const clayFlapMat = new THREE.MeshPhysicalMaterial({
            color: 0xc9d6e8,
            roughness: 0.58,
            metalness: 0,
            sheen: 0.3,
            sheenColor: new THREE.Color(0xffffff),
        });

        const backGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(2.9, 1.9, 0.22), {
            depth: 0.08,
            bevelEnabled: true,
            bevelThickness: 0.06,
            bevelSize: 0.06,
            bevelSegments: 5,
        });
        backGeo.center();
        const backMesh = new THREE.Mesh(backGeo, clayBodyMat);
        backMesh.position.z = -0.06;
        backMesh.castShadow = true;
        backMesh.receiveShadow = true;
        root.add(backMesh);

        const frontGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(2.9, 1.45, 0.2), {
            depth: 0.08,
            bevelEnabled: true,
            bevelThickness: 0.06,
            bevelSize: 0.06,
            bevelSegments: 5,
        });
        frontGeo.center();
        const frontMesh = new THREE.Mesh(frontGeo, clayPocketMat);
        frontMesh.position.set(0, -0.22, 0.14);
        frontMesh.castShadow = true;
        frontMesh.receiveShadow = true;
        root.add(frontMesh);

        const cardTex = createCardTexture(guestName);
        const cardMat = new THREE.MeshPhysicalMaterial({
            map: cardTex,
            roughness: 0.55,
            metalness: 0,
        });
        const cardEdgeMat = new THREE.MeshPhysicalMaterial({
            color: 0xfafbfd,
            roughness: 0.6,
        });
        const cardGeo = new THREE.BoxGeometry(2.55, 1.7, 0.05);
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
        flapPivot.position.set(0, 0.94, 0.2);
        root.add(flapPivot);

        const flapGeo = new THREE.ExtrudeGeometry(makeFlapShape(2.86, 1.18), {
            depth: 0.04,
            bevelEnabled: true,
            bevelThickness: 0.04,
            bevelSize: 0.04,
            bevelSegments: 4,
        });
        const flapMesh = new THREE.Mesh(flapGeo, clayFlapMat);
        flapMesh.position.z = -0.02;
        flapMesh.castShadow = true;
        flapPivot.add(flapMesh);

        const sealGroup = new THREE.Group();
        sealGroup.position.set(0, -0.96, 0.08);
        flapPivot.add(sealGroup);

        const sealDisc = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.26, 0.08, 24),
            new THREE.MeshPhysicalMaterial({ color: 0xd9534f, roughness: 0.48, sheen: 0.25 }),
        );
        sealDisc.rotation.x = Math.PI / 2;
        sealDisc.castShadow = true;
        sealGroup.add(sealDisc);

        const sealGem = new THREE.Mesh(
            new THREE.SphereGeometry(0.11, 16, 16),
            new THREE.MeshPhysicalMaterial({ color: 0xedc064, roughness: 0.42 }),
        );
        sealGem.scale.set(1, 1, 0.55);
        sealGem.position.z = 0.04;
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
            flapPivot.position.z = flapEase > 0.45 ? -0.14 : 0.2;
            sealGroup.scale.setScalar(Math.max(0.001, 1 - flapEase * 1.6));

            const cardEase = Math.max(0, (openProgress - 0.22) / 0.78);
            const smoothCard = cardEase * cardEase * (3 - 2 * cardEase);
            cardMesh.position.y = -0.05 + smoothCard * 1.25;
            cardMesh.position.z = 0.04 + smoothCard * 0.45;
            cardMesh.rotation.x = -smoothCard * 0.12;

            const floatY = noMotion ? 0 : Math.sin(elapsed * 1.6) * 0.06;
            root.position.y = floatY - smoothCard * 0.25;
            root.rotation.y = pointerCurr.x * 0.18 + Math.sin(elapsed * 0.7) * 0.04;
            root.rotation.x = -pointerCurr.y * 0.1 + 0.08;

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
            aria-label="Chạm để mở phong bì 3D"
            className="relative h-[300px] w-full max-w-[460px] cursor-pointer touch-manipulation select-none outline-none focus-visible:rounded-3xl focus-visible:ring-3 focus-visible:ring-[#1E3A5F] sm:h-[360px]"
        />
    );
}
