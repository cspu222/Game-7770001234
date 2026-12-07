
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(
    75, window.innerWidth / window.innerHeight, 0.1, 1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById('game').appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x555555, 2));

const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(10, 20, 10);
scene.add(sun);

// Ground
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(300, 300),
    new THREE.MeshStandardMaterial({ color: 0x39834b })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Roads
for (let i = -100; i <= 100; i += 40) {
    const road = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 300),
        new THREE.MeshStandardMaterial({ color: 0x333333 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(i, 0.02, 0);
    scene.add(road);
}

// Buildings
for (let x = -100; x <= 100; x += 40) {
    for (let z = -100; z <= 100; z += 40) {
        const height = 8 + Math.random() * 25;

        const building = new THREE.Mesh(
            new THREE.BoxGeometry(15, height, 15),
            new THREE.MeshStandardMaterial({
                color: new THREE.Color().setHSL(Math.random(), 0.3, 0.45)
            })
        );

        building.position.set(x + 12, height / 2, z + 12);
        scene.add(building);
    }
}

// Player
const player = new THREE.Mesh(
    new THREE.BoxGeometry(1, 2, 1),
    new THREE.MeshStandardMaterial({ color: 0x00ff99 })
);
player.position.y = 1;
scene.add(player);

camera.position.set(0, 7, 12);

const keys = {};

window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

function animate() {
    requestAnimationFrame(animate);

    if (keys['w'] || keys['arrowup']) player.position.z -= 0.15;
    if (keys['s'] || keys['arrowdown']) player.position.z += 0.15;
    if (keys['a'] || keys['arrowleft']) player.position.x -= 0.15;
    if (keys['d'] || keys['arrowright']) player.position.x += 0.15;

    camera.position.x = player.position.x;
    camera.position.z = player.position.z + 12;
    camera.position.y = player.position.y + 6;
    camera.lookAt(player.position);

    renderer.render(scene, camera);
}

document.getElementById('loading').style.display = 'none';

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
