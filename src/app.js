import * as THREE from "../node_modules/three/build/three.module.js";









const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshStandardMaterial({
  color: 0x00ff88
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light);

camera.position.z = 3;





const geometry2 = new THREE.BufferGeometry();

const vertices = [];

for (let i = 0; i < 10000; i++) {
    vertices.push(
        (Math.random() - 0.5) * 1000,
        (Math.random() - 0.5) * 1000,
        (Math.random() - 0.5) * 1000
    );
}

geometry2.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(vertices, 3)
);

const stars = new THREE.Points(
    geometry2,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 1
    })
);

scene.add(stars);






function animate() {
  requestAnimationFrame(animate);
    stars.rotation.y += 0.0005;
    camera.position.z -= 0.5;
    console.log(camera.position.z)
    if(camera.position.z == -500  ){
        camera.position.z=0
    }
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animate();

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