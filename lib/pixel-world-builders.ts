import * as THREE from 'three';

export function createDaySkyTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 4;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, '#3e8de0');
        grad.addColorStop(0.38, '#6bb7f5');
        grad.addColorStop(0.72, '#a9dcfa');
        grad.addColorStop(1, '#f4ebd5');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

export function createFacadeTileTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = '#f2ead9';
        ctx.fillRect(0, 0, 64, 64);
        ctx.strokeStyle = '#dfd3bc';
        ctx.lineWidth = 2;
        for (let x = 0; x <= 64; x += 16) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, 64);
            ctx.stroke();
        }
        for (let y = 0; y <= 64; y += 16) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(64, y);
            ctx.stroke();
        }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 3);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

export function createFacadeTitleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = '#f2ead9';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#d6c7ac';
        ctx.fillRect(0, canvas.height - 8, canvas.width, 8);
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#5c4b30';
        ctx.fillText('TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN', canvas.width / 2 + 2, 50);
        ctx.fillStyle = '#b99038';
        ctx.fillText('TRƯỜNG ĐẠI HỌC KHOA HỌC TỰ NHIÊN', canvas.width / 2, 48);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

export function createHcmusSignTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, 512, 256);
        grad.addColorStop(0, '#0a53bf');
        grad.addColorStop(1, '#0d68e3');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 256);

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 512, 12);
        ctx.fillRect(0, 246, 512, 10);

        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(138, 128, 56, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(120, 160);
        ctx.lineTo(156, 92);
        ctx.lineTo(156, 160);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#0a53bf';
        ctx.beginPath();
        ctx.arc(140, 124, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('HCMUS', 228, 66);

        ctx.font = '18px sans-serif';
        ctx.fillStyle = '#e5f0ff';
        ctx.fillText('Viet Nam National University', 230, 138);
        ctx.fillText('Ho Chi Minh City', 230, 162);
        ctx.fillText('University of Science', 230, 186);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

export function createGroundTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = '#d7d1c6';
        ctx.fillRect(0, 0, 64, 64);
        ctx.fillStyle = '#c5beb2';
        for (let y = 0; y < 64; y += 16) {
            for (let x = 0; x < 64; x += 16) {
                if ((x + y) % 32 === 0) {
                    ctx.fillRect(x + 1, y + 1, 14, 14);
                }
            }
        }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(14, 6);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
}

export function createHcmusCampusGroup(textures: {
    facadeTileTex: THREE.CanvasTexture;
    facadeTitleTex: THREE.CanvasTexture;
    hcmusSignTex: THREE.CanvasTexture;
    groundTex: THREE.CanvasTexture;
}) {
    const campus = new THREE.Group();

    const groundMat = new THREE.MeshStandardMaterial({
        map: textures.groundTex,
        roughness: 0.92,
        flatShading: true,
    });
    const ground = new THREE.Mesh(new THREE.BoxGeometry(28, 0.3, 12), groundMat);
    ground.position.set(0, -1.65, -2.5);
    ground.receiveShadow = true;
    campus.add(ground);

    const facadeMat = new THREE.MeshStandardMaterial({
        map: textures.facadeTileTex,
        roughness: 0.8,
        flatShading: true,
    });
    const trimMat = new THREE.MeshStandardMaterial({
        color: 0xe6dcc8,
        roughness: 0.78,
        flatShading: true,
    });
    const titleMat = new THREE.MeshStandardMaterial({
        map: textures.facadeTitleTex,
        roughness: 0.72,
        flatShading: true,
    });
    const shutterMat = new THREE.MeshStandardMaterial({
        color: 0x694836,
        roughness: 0.75,
        flatShading: true,
    });
    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x76a8cc,
        roughness: 0.35,
        metalness: 0.15,
        flatShading: true,
    });
    const ironMat = new THREE.MeshStandardMaterial({
        color: 0x1d4352,
        roughness: 0.55,
        metalness: 0.25,
        flatShading: true,
    });
    const whiteMat = new THREE.MeshStandardMaterial({
        color: 0xf7f3ea,
        roughness: 0.7,
        flatShading: true,
    });
    const lampMat = new THREE.MeshStandardMaterial({
        color: 0xfff8dc,
        emissive: 0xffe49e,
        emissiveIntensity: 0.6,
        roughness: 0.4,
    });

    const buildingGroup = new THREE.Group();
    const mainHall = new THREE.Mesh(new THREE.BoxGeometry(10.6, 3.3, 1.4), facadeMat);
    mainHall.position.set(-0.4, 1.1, -6.2);
    mainHall.castShadow = true;
    mainHall.receiveShadow = true;
    buildingGroup.add(mainHall);

    const titleBand = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.52, 0.12), titleMat);
    titleBand.position.set(-0.4, 2.38, -5.45);
    buildingGroup.add(titleBand);

    const awning = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.14, 0.42), trimMat);
    awning.position.set(-0.4, 1.98, -5.36);
    buildingGroup.add(awning);

    const shutterX = [-3.6, -2.95, -2.3, -1.65, 0.7, 1.35, 2.0, 2.65];
    shutterX.forEach((sx) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.78, 0.14), shutterMat);
        win.position.set(sx, 1.42, -5.46);
        buildingGroup.add(win);
    });

    const upperWing = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.1, 1.4), whiteMat);
    upperWing.position.set(3.8, 3.25, -7.2);
    buildingGroup.add(upperWing);

    for (let i = 0; i < 6; i++) {
        const uw = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.65, 0.12), glassMat);
        uw.position.set(1.3 + i * 0.96, 3.25, -6.45);
        buildingGroup.add(uw);
    }

    campus.add(buildingGroup);

    const gateGroup = new THREE.Group();
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.05, 0.75), whiteMat);
    pillar.position.set(-1.9, -0.5, -3.5);
    pillar.castShadow = true;
    gateGroup.add(pillar);

    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), lampMat);
    lamp.position.set(-1.9, 0.68, -3.5);
    gateGroup.add(lamp);

    for (let i = 0; i < 16; i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.55, 0.07), ironMat);
        bar.position.set(-6.8 + i * 0.28, -0.7, -3.5);
        gateGroup.add(bar);
    }
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.08, 0.08), ironMat);
    railTop.position.set(-4.65, -0.02, -3.5);
    gateGroup.add(railTop);
    const railMid = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.08, 0.08), ironMat);
    railMid.position.set(-4.65, -0.8, -3.5);
    gateGroup.add(railMid);

    for (let i = 0; i < 12; i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.55, 0.07), ironMat);
        bar.position.set(3.4 + i * 0.28, -0.7, -3.5);
        gateGroup.add(bar);
    }
    const rightRailTop = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 0.08), ironMat);
    rightRailTop.position.set(4.95, -0.02, -3.5);
    gateGroup.add(rightRailTop);

    campus.add(gateGroup);

    const signGroup = new THREE.Group();
    const signWall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.75, 0.65), whiteMat);
    signWall.castShadow = true;
    signWall.receiveShadow = true;
    signGroup.add(signWall);

    const signFaceMat = new THREE.MeshStandardMaterial({
        map: textures.hcmusSignTex,
        roughness: 0.55,
        flatShading: true,
    });
    const signFace = new THREE.Mesh(new THREE.BoxGeometry(3.25, 1.5, 0.08), signFaceMat);
    signFace.position.set(0, -0.02, 0.34);
    signGroup.add(signFace);

    signGroup.position.set(1.9, -0.62, -3.0);
    campus.add(signGroup);

    const trunkMat = new THREE.MeshStandardMaterial({
        color: 0x593d2b,
        roughness: 0.9,
        flatShading: true,
    });
    const leafDark = new THREE.MeshStandardMaterial({
        color: 0x2c6f3e,
        roughness: 0.82,
        flatShading: true,
    });
    const leafMid = new THREE.MeshStandardMaterial({
        color: 0x459449,
        roughness: 0.8,
        flatShading: true,
    });
    const leafBright = new THREE.MeshStandardMaterial({
        color: 0x73c458,
        roughness: 0.75,
        flatShading: true,
    });

    const createTree = (x: number, y: number, z: number, scale: number) => {
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.6, 0.32), trunkMat);
        trunk.position.y = 1.0;
        trunk.castShadow = true;
        tree.add(trunk);

        const clusters: [number, number, number, number, THREE.Material][] = [
            [0, 2.5, 0, 1.15, leafDark],
            [-0.75, 2.2, 0.25, 0.95, leafMid],
            [0.8, 2.25, 0.2, 0.95, leafMid],
            [-0.25, 3.05, 0.2, 0.95, leafBright],
            [0.45, 2.9, -0.15, 0.85, leafBright],
            [0, 2.0, 0.55, 0.78, leafMid],
        ];
        clusters.forEach(([cx, cy, cz, cr, mat]) => {
            const c = new THREE.Mesh(new THREE.DodecahedronGeometry(cr, 0), mat);
            c.position.set(cx, cy, cz);
            c.castShadow = true;
            tree.add(c);
        });
        tree.position.set(x, y, z);
        tree.scale.setScalar(scale);
        return tree;
    };

    const trees = [
        createTree(-5.2, -1.5, -3.2, 1.15),
        createTree(-3.4, -1.5, -4.4, 0.95),
        createTree(5.2, -1.5, -3.3, 1.18),
        createTree(6.8, -1.5, -4.5, 1.0),
    ];
    trees.forEach((t) => campus.add(t));

    const bushGeo = new THREE.DodecahedronGeometry(0.32, 0);
    for (let i = 0; i < 8; i++) {
        const bush = new THREE.Mesh(bushGeo, i % 2 === 0 ? leafMid : leafBright);
        bush.position.set(0.45 + i * 0.42, -1.42, -2.55 + (i % 2) * 0.12);
        bush.scale.set(1.1, 0.8, 0.9);
        campus.add(bush);
    }
    for (let i = 0; i < 5; i++) {
        const bush = new THREE.Mesh(bushGeo, i % 2 === 0 ? leafDark : leafMid);
        bush.position.set(-5.8 + i * 0.65, -1.42, -3.0);
        bush.scale.set(1.2, 0.85, 0.9);
        campus.add(bush);
    }

    return { campus, buildingGroup, gateGroup, signGroup, trees };
}

export function createCloudCluster(scale = 1) {
    const cloud = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xd9ecff,
        emissiveIntensity: 0.25,
        roughness: 0.9,
        flatShading: true,
    });
    const boxes: [number, number, number, number, number, number][] = [
        [0, 0, 0, 1.4, 0.44, 0.5],
        [-0.55, 0.18, 0.04, 0.72, 0.42, 0.44],
        [0.52, 0.14, -0.04, 0.8, 0.36, 0.44],
        [0.08, 0.32, 0, 0.68, 0.32, 0.4],
    ];
    boxes.forEach(([x, y, z, w, h, d]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        m.position.set(x, y, z);
        cloud.add(m);
    });
    cloud.scale.setScalar(scale);
    return cloud;
}

export function createGradCap(scale = 1) {
    const cap = new THREE.Group();
    const blackMat = new THREE.MeshStandardMaterial({
        color: 0x1b1e26,
        roughness: 0.68,
        flatShading: true,
    });
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf4bd3e,
        roughness: 0.42,
        metalness: 0.2,
        flatShading: true,
    });

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.19, 12), blackMat);
    crown.position.y = -0.06;
    cap.add(crown);

    const board = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.055, 0.68), blackMat);
    board.position.y = 0.06;
    board.rotation.y = Math.PI / 4;
    cap.add(board);

    const button = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8), goldMat);
    button.position.y = 0.1;
    cap.add(button);

    const tasselPivot = new THREE.Group();
    tasselPivot.position.set(0, 0.09, 0);
    const cord = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.32, 0.03), goldMat);
    cord.position.set(0.26, -0.14, 0.26);
    cord.rotation.z = -0.22;
    tasselPivot.add(cord);

    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.15, 8), goldMat);
    tassel.position.set(0.3, -0.32, 0.26);
    tasselPivot.add(tassel);
    cap.add(tasselPivot);

    cap.scale.setScalar(scale);
    return { group: cap, tasselPivot };
}

export function createDiplomaRoll(scale = 1, ribbonColor = 0xd6453a) {
    const scroll = new THREE.Group();
    const paperMat = new THREE.MeshStandardMaterial({
        color: 0xfbf4e4,
        roughness: 0.72,
        flatShading: true,
    });
    const ribbonMat = new THREE.MeshStandardMaterial({
        color: ribbonColor,
        roughness: 0.52,
        flatShading: true,
    });

    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.72, 12), paperMat);
    tube.rotation.z = Math.PI / 2;
    scroll.add(tube);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.12, 12), ribbonMat);
    band.rotation.z = Math.PI / 2;
    scroll.add(band);

    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.04), ribbonMat);
    tailL.position.set(-0.04, -0.14, 0.06);
    tailL.rotation.z = 0.32;
    scroll.add(tailL);

    const tailR = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.04), ribbonMat);
    tailR.position.set(0.04, -0.14, 0.06);
    tailR.rotation.z = -0.32;
    scroll.add(tailR);

    scroll.scale.setScalar(scale);
    return scroll;
}

export function createGradBalloon(color: number, scale = 1) {
    const balloon = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.35,
        metalness: 0.08,
    });
    const stringMat = new THREE.MeshBasicMaterial({ color: 0xf7f2ea });

    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), mat);
    sphere.scale.set(1, 1.18, 1);
    balloon.add(sphere);

    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.06, 8), mat);
    knot.position.y = -0.29;
    balloon.add(knot);

    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.65, 6), stringMat);
    string.position.y = -0.64;
    balloon.add(string);

    balloon.scale.setScalar(scale);
    return balloon;
}

export function createAcademicBooks(scale = 1) {
    const group = new THREE.Group();
    const pageMat = new THREE.MeshStandardMaterial({
        color: 0xfbf4e4,
        roughness: 0.78,
        flatShading: true,
    });
    const colors = [0x0b58c8, 0xd6453a, 0x2e6f40];
    const dims: [number, number, number][] = [
        [0.62, 0.13, 0.44],
        [0.54, 0.12, 0.4],
        [0.48, 0.11, 0.36],
    ];
    dims.forEach(([w, h, d], idx) => {
        const book = new THREE.Group();
        const coverMat = new THREE.MeshStandardMaterial({
            color: colors[idx],
            roughness: 0.7,
            flatShading: true,
        });
        book.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), coverMat));
        const pages = new THREE.Mesh(new THREE.BoxGeometry(w - 0.05, h - 0.03, d - 0.05), pageMat);
        pages.position.x = 0.025;
        book.add(pages);
        book.position.y = idx * 0.13 - 0.12;
        book.rotation.y = (idx - 1) * 0.16;
        group.add(book);
    });

    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf4bd3e,
        roughness: 0.35,
        metalness: 0.35,
        flatShading: true,
    });
    const medal = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.035, 10), goldMat);
    medal.rotation.x = Math.PI / 2;
    medal.position.set(0.32, 0.1, 0.16);
    group.add(medal);

    group.scale.setScalar(scale);
    return group;
}

export function createGradBear(scale = 1) {
    const bear = new THREE.Group();
    const furMat = new THREE.MeshStandardMaterial({
        color: 0xc99262,
        roughness: 0.78,
        flatShading: true,
    });
    const muzzleMat = new THREE.MeshStandardMaterial({
        color: 0xf6e4ce,
        roughness: 0.75,
        flatShading: true,
    });
    const darkMat = new THREE.MeshStandardMaterial({
        color: 0x1b1e26,
        roughness: 0.6,
        flatShading: true,
    });
    const sashMat = new THREE.MeshStandardMaterial({
        color: 0x0b58c8,
        roughness: 0.55,
        flatShading: true,
    });
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf4bd3e,
        roughness: 0.45,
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

export function createGradBouquet(scale = 1) {
    const bouquet = new THREE.Group();
    const wrapMat = new THREE.MeshStandardMaterial({
        color: 0xe6c79c,
        roughness: 0.78,
        flatShading: true,
    });
    const ribbonMat = new THREE.MeshStandardMaterial({
        color: 0x0b58c8,
        roughness: 0.55,
        flatShading: true,
    });
    const leafMat = new THREE.MeshStandardMaterial({
        color: 0x459449,
        roughness: 0.75,
        flatShading: true,
    });
    const flowerColors = [0xf4bd3e, 0xe86858, 0xfff3d6, 0xf59e42];

    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.62, 8), wrapMat);
    cone.rotation.x = Math.PI;
    cone.position.y = -0.18;
    bouquet.add(cone);

    const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.08, 8), ribbonMat);
    tie.position.y = -0.22;
    bouquet.add(tie);

    const flowerOffsets: [number, number, number][] = [
        [0, 0.24, 0],
        [-0.16, 0.16, 0.08],
        [0.16, 0.18, 0.06],
        [0.02, 0.14, -0.14],
    ];
    flowerOffsets.forEach(([x, y, z], idx) => {
        const fMat = new THREE.MeshStandardMaterial({
            color: flowerColors[idx % flowerColors.length],
            roughness: 0.6,
            flatShading: true,
        });
        const blossom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), fMat);
        blossom.position.set(x, y, z);
        bouquet.add(blossom);
    });

    const leafOffsets: [number, number, number][] = [
        [-0.2, 0.08, -0.05],
        [0.2, 0.08, 0.05],
        [0, 0.12, 0.18],
    ];
    leafOffsets.forEach(([x, y, z]) => {
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.04), leafMat);
        leaf.position.set(x, y, z);
        leaf.rotation.z = x * 2;
        bouquet.add(leaf);
    });

    bouquet.scale.setScalar(scale);
    return bouquet;
}

export function createBubbleOrb(radius = 0.24, tint = 0xdff2ff) {
    const bubble = new THREE.Group();
    const shellMat = new THREE.MeshStandardMaterial({
        color: tint,
        emissive: 0x8cc9ff,
        emissiveIntensity: 0.22,
        roughness: 0.15,
        metalness: 0.1,
        transparent: true,
        opacity: 0.42,
    });
    const highlightMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.85,
    });

    const sphere = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 12), shellMat);
    bubble.add(sphere);

    const glint = new THREE.Mesh(
        new THREE.BoxGeometry(radius * 0.28, radius * 0.28, radius * 0.28),
        highlightMat,
    );
    glint.position.set(-radius * 0.42, radius * 0.42, radius * 0.55);
    bubble.add(glint);

    return bubble;
}

export function createGradStudent(options: {
    skinColor: number;
    hairColor: number;
    hairStyle?: 'short' | 'side-part' | 'long' | 'ponytail' | 'bob';
    hasGlasses?: boolean;
    hasBlush?: boolean;
    handProp?: 'none' | 'diploma' | 'flower';
    scale?: number;
    mirrorWave?: boolean;
}) {
    const student = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({
        color: options.skinColor,
        roughness: 0.72,
        flatShading: true,
    });
    const hairMat = new THREE.MeshStandardMaterial({
        color: options.hairColor,
        roughness: 0.82,
        flatShading: true,
    });
    const gownMat = new THREE.MeshStandardMaterial({
        color: 0x1b1e26,
        roughness: 0.7,
        flatShading: true,
    });
    const redStoleMat = new THREE.MeshStandardMaterial({
        color: 0xb9292f,
        roughness: 0.55,
        flatShading: true,
    });
    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf4bd3e,
        roughness: 0.45,
        flatShading: true,
    });
    const eyeMat = new THREE.MeshStandardMaterial({
        color: 0x14171f,
        roughness: 0.5,
        flatShading: true,
    });
    const blushMat = new THREE.MeshStandardMaterial({
        color: 0xf29494,
        roughness: 0.8,
        flatShading: true,
    });
    const paperMat = new THREE.MeshStandardMaterial({
        color: 0xfbf4e4,
        roughness: 0.72,
        flatShading: true,
    });
    const flowerMat = new THREE.MeshStandardMaterial({
        color: 0xf4bd3e,
        roughness: 0.6,
        flatShading: true,
    });
    const stemMat = new THREE.MeshStandardMaterial({
        color: 0x459449,
        roughness: 0.75,
        flatShading: true,
    });

    const hairStyle = options.hairStyle ?? 'short';
    const isLongHair = hairStyle === 'long' || hairStyle === 'ponytail' || hairStyle === 'bob';
    const torsoW = isLongHair ? 0.29 : 0.33;

    const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 0.48, 0.2), gownMat);
    torso.position.y = 0.4;
    torso.castShadow = true;
    student.add(torso);

    const collar = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.02, 0.09, 0.22), redStoleMat);
    collar.position.y = 0.61;
    student.add(collar);

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.12), gownMat);
    legL.position.set(-0.08, 0.11, 0);
    student.add(legL);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 0.12), gownMat);
    legR.position.set(0.08, 0.11, 0);
    student.add(legR);

    const stoleL = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.45, 0.22), redStoleMat);
    stoleL.position.set(-0.085, 0.42, 0.005);
    student.add(stoleL);
    const stoleR = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.45, 0.22), redStoleMat);
    stoleR.position.set(0.085, 0.42, 0.005);
    student.add(stoleR);

    const trimL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.23), goldMat);
    trimL.position.set(-0.085, 0.23, 0.005);
    student.add(trimL);
    const trimR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.23), goldMat);
    trimR.position.set(0.085, 0.23, 0.005);
    student.add(trimR);

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.66, 0);
    headPivot.rotation.x = -0.38;
    student.add(headPivot);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), skinMat);
    head.position.y = 0.12;
    head.castShadow = true;
    headPivot.add(head);

    const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.12), hairMat);
    hairBack.position.set(0, 0.16, -0.08);
    headPivot.add(hairBack);

    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.26), hairMat);
    hairTop.position.set(0, 0.23, 0);
    headPivot.add(hairTop);

    if (hairStyle === 'side-part') {
        const bang = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.05), hairMat);
        bang.position.set(-0.04, 0.2, 0.125);
        bang.rotation.z = 0.15;
        headPivot.add(bang);
    } else if (hairStyle === 'long') {
        const longBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.1), hairMat);
        longBack.position.set(0, -0.02, -0.1);
        headPivot.add(longBack);
        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.12), hairMat);
        sideL.position.set(-0.13, 0.04, 0.02);
        headPivot.add(sideL);
        const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.12), hairMat);
        sideR.position.set(0.13, 0.04, 0.02);
        headPivot.add(sideR);
    } else if (hairStyle === 'bob') {
        const bobBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.11), hairMat);
        bobBack.position.set(0, 0.05, -0.095);
        headPivot.add(bobBack);
        const bobL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.12), hairMat);
        bobL.position.set(-0.13, 0.08, 0.03);
        headPivot.add(bobL);
        const bobR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.12), hairMat);
        bobR.position.set(0.13, 0.08, 0.03);
        headPivot.add(bobR);
    } else if (hairStyle === 'ponytail') {
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.26, 0.1), hairMat);
        tail.position.set(0, 0.04, -0.16);
        tail.rotation.x = 0.25;
        headPivot.add(tail);
        const tie = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.11), redStoleMat);
        tie.position.set(0, 0.15, -0.14);
        headPivot.add(tie);
    }

    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.02), eyeMat);
    eyeL.position.set(-0.055, 0.13, 0.122);
    headPivot.add(eyeL);
    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.02), eyeMat);
    eyeR.position.set(0.055, 0.13, 0.122);
    headPivot.add(eyeR);

    if (options.hasBlush) {
        const blushL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.025, 0.015), blushMat);
        blushL.position.set(-0.08, 0.085, 0.12);
        headPivot.add(blushL);
        const blushR = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.025, 0.015), blushMat);
        blushR.position.set(0.08, 0.085, 0.12);
        headPivot.add(blushR);
    }

    if (options.hasGlasses) {
        const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.06, 0.02), eyeMat);
        frameL.position.set(-0.058, 0.13, 0.132);
        headPivot.add(frameL);
        const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.06, 0.02), eyeMat);
        frameR.position.set(0.058, 0.13, 0.132);
        headPivot.add(frameR);
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.018, 0.02), eyeMat);
        bridge.position.set(0, 0.135, 0.132);
        headPivot.add(bridge);
    }

    const capPivot = new THREE.Group();
    capPivot.position.set(0, 0.94, 0.05);
    student.add(capPivot);

    const capCrown = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.2), gownMat);
    capCrown.position.y = -0.02;
    capPivot.add(capCrown);

    const capBoard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.32), gownMat);
    capBoard.position.y = 0.03;
    capBoard.rotation.y = Math.PI / 4;
    capPivot.add(capBoard);

    const capTassel = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.035), goldMat);
    capTassel.position.set(0.14, -0.03, 0.12);
    capPivot.add(capTassel);

    const side = options.mirrorWave ? -1 : 1;
    const waveArmPivot = new THREE.Group();
    waveArmPivot.position.set(side * 0.21, 0.58, 0);
    waveArmPivot.rotation.z = side * 2.55;
    waveArmPivot.rotation.x = -0.25;
    student.add(waveArmPivot);

    const waveSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, 0.11), gownMat);
    waveSleeve.position.y = -0.14;
    waveArmPivot.add(waveSleeve);

    const waveCuff = new THREE.Mesh(new THREE.BoxGeometry(0.108, 0.06, 0.118), redStoleMat);
    waveCuff.position.y = -0.24;
    waveArmPivot.add(waveCuff);

    const waveHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), skinMat);
    waveHand.position.y = -0.32;
    waveArmPivot.add(waveHand);

    const restArm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, 0.11), gownMat);
    restArm.position.set(-side * 0.21, 0.44, 0);
    restArm.rotation.z = -side * 0.12;
    student.add(restArm);

    const restHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), skinMat);
    restHand.position.set(-side * 0.23, 0.27, 0);
    student.add(restHand);

    if (options.handProp === 'diploma') {
        const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 8), paperMat);
        roll.rotation.x = Math.PI / 2;
        roll.position.set(-side * 0.23, 0.27, 0.1);
        student.add(roll);
        const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.05, 8), redStoleMat);
        rib.rotation.x = Math.PI / 2;
        rib.position.set(-side * 0.23, 0.27, 0.1);
        student.add(rib);
    } else if (options.handProp === 'flower') {
        const stem = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.2, 0.03), stemMat);
        stem.position.set(-side * 0.23, 0.34, 0.06);
        stem.rotation.x = 0.25;
        student.add(stem);
        const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 0), flowerMat);
        bloom.position.set(-side * 0.23, 0.44, 0.1);
        student.add(bloom);
    }

    student.scale.setScalar(options.scale ?? 1);
    return { group: student, waveArmPivot, headPivot, capPivot, side };
}

export function createItCodeBadge(scale = 1) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = '#152238';
        ctx.fillRect(0, 0, 128, 64);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, 120, 56);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('</>', 64, 33);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;

    const frontMat = new THREE.MeshBasicMaterial({ map: tex });
    const sideMat = new THREE.MeshStandardMaterial({
        color: 0x0b58c8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.25,
        roughness: 0.5,
        flatShading: true,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.28, 0.06), [
        sideMat,
        sideMat,
        sideMat,
        sideMat,
        frontMat,
        sideMat,
    ]);
    mesh.scale.setScalar(scale);
    return { mesh, tex };
}

export function createAuditoriumDoors() {
    const group = new THREE.Group();

    const stoneMat = new THREE.MeshStandardMaterial({
        color: 0xe6dac6,
        roughness: 0.82,
        flatShading: true,
        transparent: true,
        opacity: 1,
    });
    const woodMat = new THREE.MeshStandardMaterial({
        color: 0x5c221a,
        roughness: 0.58,
        flatShading: true,
        transparent: true,
        opacity: 1,
    });
    const woodPanelMat = new THREE.MeshStandardMaterial({
        color: 0x7a2e22,
        roughness: 0.52,
        flatShading: true,
        transparent: true,
        opacity: 1,
    });
    const grooveMat = new THREE.MeshStandardMaterial({
        color: 0x3b140f,
        roughness: 0.72,
        flatShading: true,
        transparent: true,
        opacity: 1,
    });
    const brassMat = new THREE.MeshStandardMaterial({
        color: 0xe8b84b,
        roughness: 0.3,
        metalness: 0.45,
        flatShading: true,
        transparent: true,
        opacity: 1,
    });
    const beamMat = new THREE.MeshBasicMaterial({
        color: 0xffe6a3,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    });

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(5.5, 9.5, 0.7), stoneMat);
    leftWall.position.set(-4.65, 0.4, 0);
    group.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(5.5, 9.5, 0.7), stoneMat);
    rightWall.position.set(4.65, 0.4, 0);
    group.add(rightWall);

    const topArch = new THREE.Mesh(new THREE.BoxGeometry(14.8, 3.6, 0.75), stoneMat);
    topArch.position.set(0, 3.9, 0);
    group.add(topArch);

    const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.85), brassMat);
    keystone.position.set(0, 2.35, 0.04);
    keystone.rotation.z = Math.PI / 4;
    group.add(keystone);

    const sunBeam = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 6.2), beamMat);
    sunBeam.position.set(0, 0.2, -0.35);
    group.add(sunBeam);

    const buildDoorLeaf = (side: -1 | 1) => {
        const pivot = new THREE.Group();
        pivot.position.set(side * 1.9, -0.2, 0.05);

        const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.88, 4.6, 0.22), woodMat);
        leaf.position.set(-side * 0.94, 0, 0);
        pivot.add(leaf);

        [-1.35, 0.05, 1.35].forEach((py) => {
            const groove = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.06, 0.25), grooveMat);
            groove.position.set(-side * 0.94, py, 0);
            pivot.add(groove);

            const panel = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.86, 0.28), woodPanelMat);
            panel.position.set(-side * 0.94, py, 0.01);
            pivot.add(panel);
        });

        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 8, 16), brassMat);
        handle.position.set(-side * 1.66, -0.15, 0.16);
        pivot.add(handle);

        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.06), brassMat);
        plate.position.set(-side * 1.66, -0.08, 0.13);
        pivot.add(plate);

        group.add(pivot);
        return pivot;
    };

    const leftDoorPivot = buildDoorLeaf(-1);
    const rightDoorPivot = buildDoorLeaf(1);

    group.visible = false;

    const materials = [stoneMat, woodMat, woodPanelMat, grooveMat, brassMat];

    return {
        group,
        leftDoorPivot,
        rightDoorPivot,
        beamMat,
        materials,
    };
}
