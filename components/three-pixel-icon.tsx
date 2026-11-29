'use client';

import { useEffect, useState } from 'react';
import * as THREE from 'three';

export type ThreeIconName =
    | 'mail-open'
    | 'clock'
    | 'map-pin'
    | 'navigation'
    | 'calendar'
    | 'phone'
    | 'car'
    | 'chevron-down'
    | 'arrow-up-right'
    | 'school-hs'
    | 'university'
    | 'mall'
    | 'hcmus-logo'
    | 'star-medal'
    | 'cash'
    | 'qr-bank'
    | 'facebook';

const iconCache = new Map<ThreeIconName, string>();
let sharedRenderer: THREE.WebGLRenderer | null = null;

function getSharedRenderer() {
    if (!sharedRenderer) {
        sharedRenderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: false,
            preserveDrawingBuffer: true,
        });
        sharedRenderer.setSize(64, 64);
        sharedRenderer.outputColorSpace = THREE.SRGBColorSpace;
        sharedRenderer.setClearColor(0x000000, 0);
    }
    return sharedRenderer;
}

function buildIconMesh(name: ThreeIconName): THREE.Group {
    const g = new THREE.Group();
    const blue = new THREE.MeshStandardMaterial({
        color: 0x0b58c8,
        roughness: 0.45,
        flatShading: true,
    });
    const dark = new THREE.MeshStandardMaterial({
        color: 0x1b222c,
        roughness: 0.55,
        flatShading: true,
    });
    const gold = new THREE.MeshStandardMaterial({
        color: 0xf4bd3e,
        roughness: 0.38,
        flatShading: true,
    });
    const cream = new THREE.MeshStandardMaterial({
        color: 0xfaf6ee,
        roughness: 0.65,
        flatShading: true,
    });
    const red = new THREE.MeshStandardMaterial({
        color: 0xc93b3b,
        roughness: 0.5,
        flatShading: true,
    });
    const glass = new THREE.MeshStandardMaterial({
        color: 0x6bb7f5,
        roughness: 0.25,
        flatShading: true,
    });
    const green = new THREE.MeshStandardMaterial({
        color: 0x3b8c4e,
        roughness: 0.6,
        flatShading: true,
    });

    if (name === 'mail-open') {
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 0.24), cream);
        base.position.y = -0.15;
        g.add(base);
        const card = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.72, 0.14), gold);
        card.position.set(0, 0.26, 0.02);
        g.add(card);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.16), blue);
        stripe.position.set(0, 0.34, 0.04);
        g.add(stripe);
        g.rotation.set(0.2, -0.3, 0);
    } else if (name === 'clock') {
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.22, 12), blue);
        rim.rotation.x = Math.PI / 2;
        g.add(rim);
        const face = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.24, 12), cream);
        face.rotation.x = Math.PI / 2;
        g.add(face);
        const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.34, 0.08), dark);
        h1.position.set(0, 0.14, 0.14);
        g.add(h1);
        const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.08), gold);
        h2.position.set(0.12, 0, 0.14);
        g.add(h2);
        g.rotation.set(0.18, -0.25, 0);
    } else if (name === 'map-pin') {
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 10, 8), red);
        head.position.y = 0.22;
        g.add(head);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.65, 8), red);
        tip.rotation.x = Math.PI;
        tip.position.y = -0.22;
        g.add(tip);
        const dot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), cream);
        dot.position.set(0, 0.24, 0.35);
        g.add(dot);
        g.rotation.set(0.15, -0.35, 0);
    } else if (name === 'navigation') {
        const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.15, 4), gold);
        arrow.rotation.z = -Math.PI / 4;
        arrow.rotation.x = 0.25;
        g.add(arrow);
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), cream);
        tail.position.set(-0.22, -0.22, 0);
        g.add(tail);
    } else if (name === 'calendar') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 0.26), cream);
        body.position.y = -0.06;
        g.add(body);
        const top = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.34, 0.28), blue);
        top.position.y = 0.36;
        g.add(top);
        const ringL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.32), gold);
        ringL.position.set(-0.32, 0.54, 0);
        g.add(ringL);
        const ringR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.32), gold);
        ringR.position.set(0.32, 0.54, 0);
        g.add(ringR);
        const mark = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.28), red);
        mark.position.set(0.14, -0.16, 0.02);
        g.add(mark);
        g.rotation.set(0.2, -0.28, 0);
    } else if (name === 'phone') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.18, 0.18), blue);
        g.add(body);
        const screen = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.86, 0.2), glass);
        screen.position.y = 0.04;
        g.add(screen);
        const btn = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.22), gold);
        btn.position.y = -0.48;
        g.add(btn);
        g.rotation.set(0.18, -0.32, -0.12);
    } else if (name === 'car') {
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.36, 0.65), blue);
        chassis.position.y = -0.12;
        g.add(chassis);
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.32, 0.56), cream);
        cabin.position.set(-0.04, 0.2, 0);
        g.add(cabin);
        [-0.36, 0.36].forEach((wx) => {
            const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.72, 8), dark);
            wheel.rotation.x = Math.PI / 2;
            wheel.position.set(wx, -0.3, 0);
            g.add(wheel);
        });
        const light = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.52), gold);
        light.position.set(0.62, -0.08, 0);
        g.add(light);
        g.rotation.set(0.2, -0.55, 0);
    } else if (name === 'chevron-down') {
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 0.22), blue);
        l.position.set(-0.18, 0, 0);
        l.rotation.z = -0.78;
        g.add(l);
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 0.22), blue);
        r.position.set(0.18, 0, 0);
        r.rotation.z = 0.78;
        g.add(r);
        g.rotation.x = 0.2;
    } else if (name === 'arrow-up-right') {
        const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.2, 0.2), blue);
        shaft.rotation.z = 0.78;
        g.add(shaft);
        const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.2, 0.2), gold);
        h1.position.set(0.18, 0.35, 0);
        g.add(h1);
        const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.55, 0.2), gold);
        h2.position.set(0.35, 0.18, 0);
        g.add(h2);
    } else if (name === 'school-hs') {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.62, 0.65), cream);
        wall.position.y = -0.22;
        g.add(wall);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.24, 0.72), red);
        roof.position.y = 0.18;
        g.add(roof);
        const tower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.42), cream);
        tower.position.y = 0.42;
        g.add(tower);
        const towerRoof = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.28, 4), red);
        towerRoof.rotation.y = Math.PI / 4;
        towerRoof.position.y = 0.74;
        g.add(towerRoof);
        const clockFace = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.44), gold);
        clockFace.position.y = 0.45;
        g.add(clockFace);
        const tree = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), green);
        tree.position.set(-0.74, -0.25, 0.25);
        g.add(tree);
        g.rotation.set(0.2, -0.45, 0);
    } else if (name === 'university') {
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.72, 0.65), cream);
        base.position.y = -0.18;
        g.add(base);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.22, 0.7), blue);
        roof.position.y = 0.26;
        g.add(roof);
        const pediment = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.18, 8), cream);
        pediment.rotation.x = Math.PI / 2;
        pediment.position.set(0, 0.42, 0.26);
        g.add(pediment);
        [-0.44, -0.16, 0.16, 0.44].forEach((px) => {
            const col = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.65, 0.12), cream);
            col.position.set(px, -0.18, 0.36);
            g.add(col);
        });
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.48, 0.08), glass);
        door.position.set(0, -0.26, 0.33);
        g.add(door);
        g.rotation.set(0.2, -0.45, 0);
    } else if (name === 'mall') {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.15, 0.72), glass);
        tower.position.y = -0.02;
        g.add(tower);
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 0.78), dark);
        frame.position.y = 0.56;
        g.add(frame);
        const signA = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.1), red);
        signA.position.set(-0.26, 0.22, 0.38);
        g.add(signA);
        const signB = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.1), gold);
        signB.position.set(0.02, 0.22, 0.38);
        g.add(signB);
        const signC = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.1), green);
        signC.position.set(0.3, 0.22, 0.38);
        g.add(signC);
        const entrance = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.2), blue);
        entrance.position.set(0, -0.46, 0.4);
        g.add(entrance);
        g.rotation.set(0.2, -0.45, 0);
    } else if (name === 'hcmus-logo') {
        const shield = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.22, 0.24), blue);
        g.add(shield);
        const border = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 0.18), gold);
        g.add(border);
        const sail = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.76, 4), cream);
        sail.position.set(0, 0.04, 0.18);
        sail.rotation.y = Math.PI / 4;
        g.add(sail);
        const atom = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 6, 12), gold);
        atom.position.set(0, 0.06, 0.28);
        atom.rotation.set(0.5, 0.4, 0);
        g.add(atom);
        g.rotation.set(0.16, -0.26, 0);
    } else if (name === 'star-medal') {
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), gold);
        g.add(star);
        const core = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), cream);
        g.add(core);
        g.rotation.set(0.25, 0.4, 0);
    } else if (name === 'cash') {
        const billBot = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.16, 0.72), green);
        billBot.position.y = -0.14;
        g.add(billBot);
        const billTop = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.16, 0.72), green);
        billTop.position.y = 0.06;
        g.add(billTop);
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.4, 0.76), gold);
        band.position.y = -0.04;
        g.add(band);
        const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 10), cream);
        coin.position.set(0.38, 0.18, 0.12);
        g.add(coin);
        g.rotation.set(0.36, -0.45, 0);
    } else if (name === 'qr-bank') {
        const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.32, 0.16), blue);
        g.add(phoneBody);
        const screen = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.02, 0.18), cream);
        screen.position.y = 0.03;
        g.add(screen);
        const qrBoxes: [number, number][] = [
            [-0.17, 0.24],
            [0.17, 0.24],
            [-0.17, -0.14],
            [0.14, -0.12],
        ];
        qrBoxes.forEach(([qx, qy]) => {
            const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.2), dark);
            m.position.set(qx, qy, 0.02);
            g.add(m);
        });
        const laser = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.22), gold);
        laser.position.set(0, 0.05, 0.04);
        g.add(laser);
        g.rotation.set(0.16, -0.28, -0.06);
    } else if (name === 'facebook') {
        const fbBlue = new THREE.MeshStandardMaterial({
            color: 0x1877f2,
            roughness: 0.4,
            flatShading: true,
        });
        const tile = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.18, 0.24), fbBlue);
        g.add(tile);
        const rim = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.26, 0.16), blue);
        g.add(rim);
        const stem = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.88, 0.14), cream);
        stem.position.set(0.04, -0.14, 0.14);
        g.add(stem);
        const topHook = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.14), cream);
        topHook.position.set(0.14, 0.28, 0.14);
        g.add(topHook);
        const cross = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.14), cream);
        cross.position.set(0.08, 0.02, 0.14);
        g.add(cross);
        g.rotation.set(0.18, -0.28, 0);
    }

    return g;
}

function renderIconToDataUrl(name: ThreeIconName): string {
    const cached = iconCache.get(name);
    if (cached) return cached;
    if (typeof window === 'undefined') return '';

    try {
        const renderer = getSharedRenderer();
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
        camera.position.set(0, 0.15, 3.2);
        camera.lookAt(0, 0, 0);

        scene.add(new THREE.AmbientLight(0xffffff, 1.25));
        const key = new THREE.DirectionalLight(0xfff4de, 1.8);
        key.position.set(3, 4, 4);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x8ec5ff, 0.7);
        rim.position.set(-3, -1, 2);
        scene.add(rim);

        const group = buildIconMesh(name);
        scene.add(group);
        renderer.render(scene, camera);
        const dataUrl = renderer.domElement.toDataURL('image/png');

        group.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
                obj.geometry.dispose();
                if (Array.isArray(obj.material)) {
                    obj.material.forEach((m) => m.dispose());
                } else {
                    obj.material.dispose();
                }
            }
        });

        iconCache.set(name, dataUrl);
        return dataUrl;
    } catch {
        return '';
    }
}

export function ThreePixelIcon({
    name,
    size = 18,
    alt = '',
    className = '',
}: {
    name: ThreeIconName;
    size?: number;
    alt?: string;
    className?: string;
}) {
    const [src, setSrc] = useState<string>(() => iconCache.get(name) ?? '');

    useEffect(() => {
        if (src) return;
        const raf = requestAnimationFrame(() => {
            const url = renderIconToDataUrl(name);
            if (url) setSrc(url);
        });
        return () => cancelAnimationFrame(raf);
    }, [name, src]);

    if (!src) {
        return (
            <span
                style={{ width: size, height: size }}
                className={`inline-block shrink-0 ${className}`}
                aria-hidden={alt === ''}
            />
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            width={size}
            height={size}
            style={{ width: size, height: size, imageRendering: 'pixelated' }}
            className={`inline-block shrink-0 object-contain ${className}`}
            aria-hidden={alt === ''}
        />
    );
}
