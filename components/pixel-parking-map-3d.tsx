'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPixelatedPass } from 'three/examples/jsm/postprocessing/RenderPixelatedPass.js';

function createLabelSprite(text: string, bgColor: string, textColor: string, scaleX = 2.2) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 112;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(4, 12, 504, 88);
        ctx.strokeStyle = '#1b222c';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 12, 504, 88);

        ctx.fillStyle = textColor;
        ctx.font = 'bold 34px "Chakra Petch", "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 256, 56);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(scaleX, scaleX * (112 / 512), 1);
    return { sprite, tex, mat };
}

export function PixelParkingMap3D() {
    const mountRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const w = container.clientWidth || 640;
        const h = container.clientHeight || 280;
        const isMobile = w < 520;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xdbeafe);

        const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 40);
        camera.position.set(0.2, isMobile ? 8.8 : 7.6, isMobile ? 8.4 : 7.0);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({
            antialias: false,
            powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        container.appendChild(renderer.domElement);

        const composer = new EffectComposer(renderer);
        const pixelPass = new RenderPixelatedPass(isMobile ? 2 : 3, scene, camera, {
            normalEdgeStrength: 0.28,
            depthEdgeStrength: 0.36,
        });
        composer.addPass(pixelPass);
        const outputPass = new OutputPass();
        composer.addPass(outputPass);

        scene.add(new THREE.AmbientLight(0xfff5e4, 1.25));
        const sun = new THREE.DirectionalLight(0xffe7c2, 1.75);
        sun.position.set(5, 8, 5);
        scene.add(sun);

        const mapGroup = new THREE.Group();
        scene.add(mapGroup);

        const groundMat = new THREE.MeshStandardMaterial({
            color: 0xece5d5,
            roughness: 0.92,
            flatShading: true,
        });
        const roadMat = new THREE.MeshStandardMaterial({
            color: 0x5c6878,
            roughness: 0.85,
            flatShading: true,
        });
        const laneMat = new THREE.MeshBasicMaterial({ color: 0xfaf6ee });
        const shortcutMat = new THREE.MeshStandardMaterial({
            color: 0x89a894,
            roughness: 0.85,
            flatShading: true,
        });
        const creamMat = new THREE.MeshStandardMaterial({
            color: 0xfaf4e6,
            roughness: 0.72,
            flatShading: true,
        });
        const redMat = new THREE.MeshStandardMaterial({
            color: 0xc94238,
            roughness: 0.6,
            flatShading: true,
        });
        const blueMat = new THREE.MeshStandardMaterial({
            color: 0x0b58c8,
            roughness: 0.52,
            flatShading: true,
        });
        const glassMat = new THREE.MeshStandardMaterial({
            color: 0x6bb7f5,
            roughness: 0.3,
            flatShading: true,
        });
        const goldMat = new THREE.MeshStandardMaterial({
            color: 0xf4bd3e,
            roughness: 0.4,
            flatShading: true,
        });
        const greenMat = new THREE.MeshStandardMaterial({
            color: 0x459449,
            roughness: 0.8,
            flatShading: true,
        });
        const trunkMat = new THREE.MeshStandardMaterial({
            color: 0x593d2b,
            roughness: 0.9,
            flatShading: true,
        });

        const base = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.3, 8.2), groundMat);
        base.position.y = -0.15;
        mapGroup.add(base);

        const nvcRoad = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.04, 8.2), roadMat);
        nvcRoad.position.set(0.65, 0.02, 0);
        nvcRoad.rotation.y = 0.16;
        mapGroup.add(nvcRoad);

        for (let i = -3; i <= 3; i++) {
            const dash = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.45), laneMat);
            dash.position.set(0.65 + Math.sin(0.16) * i * 1.05, 0.03, i * 1.05);
            dash.rotation.y = 0.16;
            mapGroup.add(dash);
        }

        const advRoad = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.04, 0.85), roadMat);
        advRoad.position.set(-1.3, 0.02, 3.25);
        advRoad.rotation.y = 0.14;
        mapGroup.add(advRoad);

        for (let i = 0; i < 4; i++) {
            const cw = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.72), laneMat);
            cw.position.set(0.15 + i * 0.28, 0.03, -2.05);
            cw.rotation.y = 0.16;
            mapGroup.add(cw);
        }

        const shortcutPath = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 2.3), shortcutMat);
        shortcutPath.position.set(-1.75, 0.02, 1.05);
        shortcutPath.rotation.y = -0.2;
        mapGroup.add(shortcutPath);

        const lhpGroup = new THREE.Group();
        lhpGroup.position.set(-2.35, 0, -2.75);
        const lhpHall = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.62, 0.9), creamMat);
        lhpHall.position.y = 0.31;
        lhpGroup.add(lhpHall);
        const lhpRoof = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.22, 1.0), redMat);
        lhpRoof.position.y = 0.72;
        lhpGroup.add(lhpRoof);
        const lhpTower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.42), creamMat);
        lhpTower.position.y = 0.95;
        lhpGroup.add(lhpTower);
        const lhpCap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.28, 4), redMat);
        lhpCap.rotation.y = Math.PI / 4;
        lhpCap.position.y = 1.3;
        lhpGroup.add(lhpCap);
        mapGroup.add(lhpGroup);

        const hcmusGroup = new THREE.Group();
        hcmusGroup.position.set(-0.95, 0, -0.35);
        const hcmusHall = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.85, 1.05), creamMat);
        hcmusHall.position.y = 0.425;
        hcmusGroup.add(hcmusHall);
        const hcmusSign = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.2), blueMat);
        hcmusSign.position.set(0.5, 0.21, 0.68);
        hcmusGroup.add(hcmusSign);
        mapGroup.add(hcmusGroup);

        const pinGroup = new THREE.Group();
        pinGroup.position.set(-0.95, 1.45, -0.35);
        const pinHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), redMat);
        pinHead.position.y = 0.18;
        pinGroup.add(pinHead);
        const pinTip = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.34, 8), redMat);
        pinTip.rotation.x = Math.PI;
        pinTip.position.y = -0.05;
        pinGroup.add(pinTip);
        const pinDot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), goldMat);
        pinDot.position.set(0, 0.18, 0.18);
        pinGroup.add(pinDot);
        mapGroup.add(pinGroup);

        const hcmueGroup = new THREE.Group();
        hcmueGroup.position.set(-2.0, 0, 2.25);
        const hcmueMain = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.72, 0.9), creamMat);
        hcmueMain.position.y = 0.36;
        hcmueGroup.add(hcmueMain);
        const hcmueRoof = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.16, 0.96), blueMat);
        hcmueRoof.position.y = 0.78;
        hcmueGroup.add(hcmueRoof);
        [-0.55, -0.18, 0.18, 0.55].forEach((px) => {
            const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.66, 0.12), creamMat);
            pillar.position.set(px, 0.33, 0.48);
            hcmueGroup.add(pillar);
        });
        mapGroup.add(hcmueGroup);

        const nzGroup = new THREE.Group();
        nzGroup.position.set(2.35, 0, -2.35);
        const nzTower = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.35, 1.05), glassMat);
        nzTower.position.y = 0.675;
        nzGroup.add(nzTower);
        const nzTop = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.16, 1.1), blueMat);
        nzTop.position.y = 1.4;
        nzGroup.add(nzTop);
        const nzLogo = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.24, 0.08), goldMat);
        nzLogo.position.set(0, 0.95, 0.55);
        nzGroup.add(nzLogo);
        mapGroup.add(nzGroup);

        const treePositions: [number, number][] = [
            [-3.7, -1.4],
            [-3.5, 0.6],
            [-0.4, -2.6],
            [2.6, 0.6],
            [2.4, 2.2],
            [-3.6, 2.5],
        ];
        treePositions.forEach(([tx, tz]) => {
            const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, 0.14), trunkMat);
            trunk.position.set(tx, 0.19, tz);
            mapGroup.add(trunk);
            const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), greenMat);
            canopy.position.set(tx, 0.52, tz);
            mapGroup.add(canopy);
        });

        const routeConfigs = [
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-1.85, 0.22, -2.4),
                    new THREE.Vector3(-0.35, 0.22, -1.8),
                    new THREE.Vector3(-0.25, 0.22, -0.55),
                    new THREE.Vector3(-0.65, 0.22, -0.35),
                ]),
                color: 0xf4bd3e,
            },
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-1.95, 0.22, 1.85),
                    new THREE.Vector3(-1.8, 0.22, 1.05),
                    new THREE.Vector3(-1.55, 0.22, 0.2),
                    new THREE.Vector3(-1.15, 0.22, -0.25),
                ]),
                color: 0x38bdf8,
            },
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(1.85, 0.22, -2.2),
                    new THREE.Vector3(0.95, 0.22, -2.05),
                    new THREE.Vector3(0.05, 0.22, -1.9),
                    new THREE.Vector3(-0.55, 0.22, -0.55),
                ]),
                color: 0xfb7185,
            },
        ];

        const routeArrows: Array<{
            mesh: THREE.Mesh;
            curve: THREE.CatmullRomCurve3;
            offset: number;
        }> = [];
        const arrowGeo = new THREE.ConeGeometry(0.12, 0.28, 4);
        const upVec = new THREE.Vector3(0, 1, 0);

        routeConfigs.forEach((rc) => {
            const tubeGeo = new THREE.TubeGeometry(rc.curve, 24, 0.045, 6, false);
            const tubeMat = new THREE.MeshBasicMaterial({
                color: rc.color,
                transparent: true,
                opacity: 0.78,
            });
            mapGroup.add(new THREE.Mesh(tubeGeo, tubeMat));

            const headMat = new THREE.MeshBasicMaterial({ color: rc.color });
            [0, 0.5].forEach((offset) => {
                const arrow = new THREE.Mesh(arrowGeo, headMat);
                mapGroup.add(arrow);
                routeArrows.push({ mesh: arrow, curve: rc.curve, offset });
            });
        });

        const labels = [
            {
                ...createLabelSprite('Lê Hồng Phong ★', '#f4bd3e', '#1b222c', 2.45),
                pos: [-2.45, 1.75, -2.75] as [number, number, number],
            },
            {
                ...createLabelSprite('ĐH KHTN (Điểm đến)', '#0b58c8', '#ffffff', 2.65),
                pos: [-0.95, 2.2, -0.35] as [number, number, number],
            },
            {
                ...createLabelSprite('ĐH Sư phạm', '#faf6ee', '#0b58c8', 2.15),
                pos: [-2.05, 1.35, 2.25] as [number, number, number],
            },
            {
                ...createLabelSprite('Nowzone', '#faf6ee', '#1b222c', 1.85),
                pos: [2.35, 2.0, -2.35] as [number, number, number],
            },
            {
                ...createLabelSprite('Đ. Nguyễn Văn Cừ', '#1b222c', '#faf6ee', 2.3),
                pos: [1.3, 0.45, 1.4] as [number, number, number],
            },
            {
                ...createLabelSprite('Đ. An Dương Vương', '#1b222c', '#faf6ee', 2.4),
                pos: [-1.2, 0.42, 3.55] as [number, number, number],
            },
        ];
        labels.forEach((lb) => {
            lb.sprite.position.set(...lb.pos);
            mapGroup.add(lb.sprite);
        });

        let targetRotY = -0.08;
        let currentRotY = -0.08;
        let isDragging = false;
        let lastX = 0;

        const onPointerDown = (e: PointerEvent) => {
            isDragging = true;
            lastX = e.clientX;
        };
        const onPointerMove = (e: PointerEvent) => {
            if (!isDragging) return;
            const dx = e.clientX - lastX;
            lastX = e.clientX;
            targetRotY = THREE.MathUtils.clamp(targetRotY + dx * 0.008, -0.55, 0.55);
        };
        const onPointerUp = () => {
            isDragging = false;
        };

        const dom = renderer.domElement;
        dom.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerup', onPointerUp, { passive: true });

        const onResize = () => {
            if (!container) return;
            const nw = container.clientWidth || 640;
            const nh = container.clientHeight || 280;
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh);
            composer.setSize(nw, nh);
        };
        window.addEventListener('resize', onResize, { passive: true });

        let raf = 0;
        const clock = new THREE.Clock();

        const animate = () => {
            raf = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            if (!isDragging) {
                targetRotY += (-0.08 - targetRotY) * 0.015;
            }
            currentRotY += (targetRotY - currentRotY) * 0.1;
            mapGroup.rotation.y = currentRotY;

            pinGroup.position.y = 1.45 + Math.sin(t * 2.6) * 0.12;
            pinGroup.rotation.y = t * 1.1;

            routeArrows.forEach((ra) => {
                const u = (t * 0.34 + ra.offset) % 1;
                const pos = ra.curve.getPointAt(u);
                const tan = ra.curve.getTangentAt(u).normalize();
                ra.mesh.position.copy(pos);
                ra.mesh.quaternion.setFromUnitVectors(upVec, tan);
            });

            composer.render();
        };
        animate();

        return () => {
            cancelAnimationFrame(raf);
            dom.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('resize', onResize);

            labels.forEach((lb) => {
                lb.tex.dispose();
                lb.mat.dispose();
            });
            arrowGeo.dispose();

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

            pixelPass.dispose();
            outputPass.dispose();
            composer.dispose();
            renderer.dispose();
            if (dom.parentNode === container) {
                container.removeChild(dom);
            }
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="relative h-[250px] w-full cursor-grab overflow-hidden rounded-[10px] border-2 border-[#0B58C8]/28 bg-[#DBEAFE] active:cursor-grabbing sm:h-[300px]"
            aria-label="Bản đồ 3D khu vực ĐH Khoa học Tự nhiên và các điểm gửi xe"
        />
    );
}
