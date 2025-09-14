// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(25, window.innerWidth / window.innerHeight, 0.1,1000 );
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
    alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(1, 1, 1);
scene.add(pointLight);

// bike model
let bike;
const loader = new THREE.GLTFLoader();
loader.load('./ducati.glb', function (gltf) {
    bike = gltf.scene;
    bike.scale.set(1*2, 1*2, 1*2);
    scene.add(bike);

    // GSAP animation
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(bike.rotation, {
        y: Math.PI * 1.2,
        scrollTrigger: {
            scrub: 1
        }
    });
    gsap.to(bike.position, {
        x: 2,
        y: -2,
        scrollTrigger: {
            scrub: 1
        }
    });
});

// Animate
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});