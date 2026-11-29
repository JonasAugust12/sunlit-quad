'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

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
        const r = 24;
        const w = canvas.width - 16;
        const h = canvas.height - 16;
        ctx.beginPath();
        ctx.roundRect(8, 8, w, h, r);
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

        const defaultPos = new THREE.Vector3(0.4, isMobile ? 9.2 : 7.8, isMobile ? 8.8 : 7.2);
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
        const redMat = new THREE.MeshStandardMaterial({ color: 0xc94238, roughness: 0.52 });
        const blueMat = new THREE.MeshStandardMaterial({ color: 0x0b58c8, roughness: 0.45 });
        const glassMat = new THREE.MeshStandardMaterial({
            color: 0x60a5fa,
            roughness: 0.22,
            metalness: 0.15,
        });
        const goldMat = new THREE.MeshStandardMaterial({
            color: 0xf4bd3e,
            roughness: 0.32,
            metalness: 0.25,
        });
        const greenMat = new THREE.MeshStandardMaterial({ color: 0x3b8c4e, roughness: 0.75 });
        const leafLightMat = new THREE.MeshStandardMaterial({ color: 0x5cb364, roughness: 0.72 });
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4a35, roughness: 0.85 });

        const base = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.35, 9.2), groundMat);
        base.position.y = -0.18;
        base.receiveShadow = true;
        mapGroup.add(base);

        const nvcRoad = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.04, 9.2), roadMat);
        nvcRoad.position.set(0.75, 0.02, 0);
        nvcRoad.rotation.y = 0.17;
        nvcRoad.receiveShadow = true;
        mapGroup.add(nvcRoad);

        for (let i = -4; i <= 4; i++) {
            const dash = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.42), laneMat);
            dash.position.set(0.75 + Math.sin(0.17) * i * 0.95, 0.025, i * 0.95);
            dash.rotation.y = 0.17;
            mapGroup.add(dash);
        }

        const advRoad = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.04, 0.92), roadMat);
        advRoad.position.set(-1.5, 0.02, 3.5);
        advRoad.rotation.y = 0.14;
        advRoad.receiveShadow = true;
        mapGroup.add(advRoad);

        const sideRoadTop = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.04, 0.46), roadMat);
        sideRoadTop.position.set(-1.9, 0.02, -1.75);
        sideRoadTop.rotation.y = 0.16;
        mapGroup.add(sideRoadTop);

        for (let i = 0; i < 5; i++) {
            const cw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 0.76), laneMat);
            cw.position.set(0.18 + i * 0.25, 0.025, -2.15);
            cw.rotation.y = 0.17;
            mapGroup.add(cw);
        }

        const shortcutPath = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 2.35), shortcutMat);
        shortcutPath.position.set(-1.75, 0.02, 1.05);
        shortcutPath.rotation.y = -0.18;
        mapGroup.add(shortcutPath);

        const lhpPad = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 1.8), blockMat);
        lhpPad.position.set(-2.35, 0.01, -2.95);
        mapGroup.add(lhpPad);

        const lhpGroup = new THREE.Group();
        lhpGroup.position.set(-2.35, 0, -2.95);
        const lhpHall = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.56, 0.78), creamMat);
        lhpHall.position.y = 0.28;
        lhpHall.castShadow = true;
        lhpGroup.add(lhpHall);
        const lhpRoof = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.18, 0.88), redMat);
        lhpRoof.position.y = 0.65;
        lhpRoof.castShadow = true;
        lhpGroup.add(lhpRoof);
        const lhpTower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.42), creamMat);
        lhpTower.position.y = 0.88;
        lhpGroup.add(lhpTower);
        const lhpCap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.28, 4), redMat);
        lhpCap.rotation.y = Math.PI / 4;
        lhpCap.position.y = 1.22;
        lhpGroup.add(lhpCap);
        mapGroup.add(lhpGroup);

        const hcmusPad = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.04, 2.0), blockMat);
        hcmusPad.position.set(-1.05, 0.01, -0.35);
        mapGroup.add(hcmusPad);

        const hcmusGroup = new THREE.Group();
        hcmusGroup.position.set(-1.05, 0, -0.35);
        const hcmusHall = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.78, 0.96), creamMat);
        hcmusHall.position.y = 0.39;
        hcmusHall.castShadow = true;
        hcmusGroup.add(hcmusHall);
        const hcmusUpper = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.72), creamMat);
        hcmusUpper.position.set(-0.25, 0.95, -0.1);
        hcmusUpper.castShadow = true;
        hcmusGroup.add(hcmusUpper);
        const hcmusSign = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.38, 0.16), blueMat);
        hcmusSign.position.set(0.55, 0.19, 0.68);
        hcmusSign.castShadow = true;
        hcmusGroup.add(hcmusSign);
        mapGroup.add(hcmusGroup);

        const pinGroup = new THREE.Group();
        pinGroup.position.set(-1.05, 1.55, -0.35);
        const pinHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 16), redMat);
        pinHead.position.y = 0.16;
        pinGroup.add(pinHead);
        const pinTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 16), redMat);
        pinTip.rotation.x = Math.PI;
        pinTip.position.y = -0.06;
        pinGroup.add(pinTip);
        const pinDot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), goldMat);
        pinDot.position.set(0, 0.16, 0.17);
        pinGroup.add(pinDot);
        mapGroup.add(pinGroup);

        const hcmuePad = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.04, 1.7), blockMat);
        hcmuePad.position.set(-2.05, 0.01, 2.35);
        mapGroup.add(hcmuePad);

        const hcmueGroup = new THREE.Group();
        hcmueGroup.position.set(-2.05, 0, 2.35);
        const hcmueMain = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.68, 0.88), creamMat);
        hcmueMain.position.y = 0.34;
        hcmueMain.castShadow = true;
        hcmueGroup.add(hcmueMain);
        const hcmueRoof = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.14, 0.94), blueMat);
        hcmueRoof.position.y = 0.74;
        hcmueGroup.add(hcmueRoof);
        [-0.6, -0.2, 0.2, 0.6].forEach((px) => {
            const pillar = new THREE.Mesh(
                new THREE.CylinderGeometry(0.045, 0.045, 0.62, 10),
                creamMat,
            );
            pillar.position.set(px, 0.31, 0.48);
            hcmueGroup.add(pillar);
        });
        mapGroup.add(hcmueGroup);

        const nzGroup = new THREE.Group();
        nzGroup.position.set(2.5, 0, -2.5);
        const nzTower = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.32, 1.08), glassMat);
        nzTower.position.y = 0.66;
        nzTower.castShadow = true;
        nzGroup.add(nzTower);
        const nzTop = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.14, 1.14), blueMat);
        nzTop.position.y = 1.38;
        nzGroup.add(nzTop);
        const nzLogo = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.22, 0.08), goldMat);
        nzLogo.position.set(0, 0.92, 0.56);
        nzGroup.add(nzLogo);
        mapGroup.add(nzGroup);

        const treePositions: [number, number][] = [
            [-3.9, -1.6],
            [-3.7, 0.6],
            [-0.4, -2.7],
            [2.7, 0.6],
            [2.5, 2.2],
            [-3.8, 2.6],
            [0.2, 2.1],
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

        const routeConfigs = [
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-1.85, 0.2, -2.45),
                    new THREE.Vector3(-0.3, 0.2, -1.85),
                    new THREE.Vector3(-0.15, 0.2, -0.55),
                    new THREE.Vector3(-0.6, 0.2, -0.35),
                ]),
                color: 0xf4bd3e,
            },
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-2.0, 0.2, 1.9),
                    new THREE.Vector3(-1.82, 0.2, 1.05),
                    new THREE.Vector3(-1.58, 0.2, 0.25),
                    new THREE.Vector3(-1.2, 0.2, -0.2),
                ]),
                color: 0x0284c7,
            },
            {
                curve: new THREE.CatmullRomCurve3([
                    new THREE.Vector3(1.9, 0.2, -2.35),
                    new THREE.Vector3(0.95, 0.2, -2.18),
                    new THREE.Vector3(0.05, 0.2, -2.02),
                    new THREE.Vector3(-0.5, 0.2, -0.55),
                ]),
                color: 0xe11d48,
            },
        ];

        const routeArrows: Array<{
            mesh: THREE.Mesh;
            curve: THREE.CatmullRomCurve3;
            offset: number;
        }> = [];
        const arrowGeo = new THREE.ConeGeometry(0.11, 0.28, 12);
        const upVec = new THREE.Vector3(0, 1, 0);

        routeConfigs.forEach((rc) => {
            const tubeGeo = new THREE.TubeGeometry(rc.curve, 32, 0.04, 10, false);
            const tubeMat = new THREE.MeshBasicMaterial({
                color: rc.color,
                transparent: true,
                opacity: 0.85,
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
                ...createCrispLabel(
                    'THPT Chuyên Lê Hồng Phong',
                    '★ Highly rcm · Gửi xe',
                    '#fef3c7',
                    '#1b222c',
                    '#d99b26',
                    2.75,
                ),
                pos: [-2.35, 1.85, -2.95] as [number, number, number],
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
                pos: [-1.05, 2.35, -0.35] as [number, number, number],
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
                pos: [-2.05, 1.5, 2.35] as [number, number, number],
            },
            {
                ...createCrispLabel(
                    'TTTM Nowzone',
                    'Đối diện · Băng qua đường',
                    '#ffffff',
                    '#1b222c',
                    '#e11d48',
                    2.3,
                ),
                pos: [2.5, 2.1, -2.5] as [number, number, number],
            },
            {
                ...createCrispLabel('Đ. Nguyễn Văn Cừ', null, '#1b222c', '#faf6ee', '#1b222c', 2.0),
                pos: [1.35, 0.38, 1.5] as [number, number, number],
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
                pos: [-1.4, 0.38, 3.85] as [number, number, number],
            },
        ];
        labels.forEach((lb) => {
            lb.sprite.position.set(...lb.pos);
            mapGroup.add(lb.sprite);
        });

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

            pinGroup.position.y = 1.55 + Math.sin(t * 2.6) * 0.1;
            pinGroup.rotation.y = t * 1.1;

            routeArrows.forEach((ra) => {
                const u = (t * 0.32 + ra.offset) % 1;
                const pos = ra.curve.getPointAt(u);
                const tan = ra.curve.getTangentAt(u).normalize();
                ra.mesh.position.copy(pos);
                ra.mesh.quaternion.setFromUnitVectors(upVec, tan);
            });

            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', onResize);
            controls.dispose();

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
