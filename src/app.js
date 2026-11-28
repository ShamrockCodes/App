
// Three Js Import
import * as THREE from "../node_modules/three/build/three.module.js";
// Module Imports
import { Player } from "./player.js"

const player=new Player();










// Scene



const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document.body.appendChild(renderer.domElement);












// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 5;

// Cube
const geometry = new THREE.BoxGeometry(
    1,
    1,
    1
);

const material = new THREE.MeshStandardMaterial({
    color: 0x00ff88
});

const cube = new THREE.Mesh(
    geometry,
    material
);

scene.add(cube);
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 20),
    new THREE.MeshStandardMaterial({
        color: 0x444444
    })
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -3;

scene.add(floor);
// Lights
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    0.5
);

scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(
    0xffffff,
    2
);

directionalLight.position.set(
    5,
    5,
    5
);

scene.add(directionalLight);

// Explosion Data
const pieces = [];
let exploded = false;

function explode() {

    if (exploded) return;

    exploded = true;

    scene.remove(cube);

    const divisions = 3;
    const pieceSize = 1 / divisions;

    for (let x = 0; x < divisions; x++) {
        for (let y = 0; y < divisions; y++) {
            for (let z = 0; z < divisions; z++) {

                const piece = new THREE.Mesh(
                    new THREE.BoxGeometry(
                        pieceSize,
                        pieceSize,
                        pieceSize
                    ),
                    new THREE.MeshStandardMaterial({
                        color: 0x00ff88
                    })
                );

                piece.position.set(
                    (x - 1) * pieceSize,
                    (y - 1) * pieceSize,
                    (z - 1) * pieceSize
                );

                const velocity = new THREE.Vector3(
                    piece.position.x,
                    piece.position.y,
                    piece.position.z
                )
                .normalize()
                .multiplyScalar(
                    0.02 + Math.random() * 0.05
                );

                piece.userData.velocity = velocity;

                scene.add(piece);
                pieces.push(piece);
            }
        }
    }
}

// Click to explode
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener("click", (event) => {

    if (exploded) return;

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;

    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(
        mouse,
        camera
    );

    const intersects =
        raycaster.intersectObject(cube);

    if (intersects.length > 0) {

        explode();

    }

});

// Animation loop
function animate() {

    requestAnimationFrame(animate);

    if (!exploded) {

        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;

    } else {

        pieces.forEach(piece => {

            // gravity
            piece.userData.velocity.y -= 0.0005;

            piece.position.add(
                piece.userData.velocity
            );

            if (piece.position.y < -3) {

        piece.position.y = -3;

        // bounce
        piece.userData.velocity.y *= -0.8;
    }
            piece.rotation.x += 0.03;
            piece.rotation.y += 0.03;

        });

    }

    renderer.render(
        scene,
        camera
    );
}

animate();

// Resize handling
window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth /
        window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});