import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// 1. Escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 2. Iluminación Frontal (Desde la posición de la cámara hacia los objetos)
// Una luz direccional potente justo delante
const frontalLight = new THREE.DirectionalLight(0xffffff, 1.2);
frontalLight.position.set(0, 0, 10);
scene.add(frontalLight);

// Una luz ambiental más suave para rellenar sombras
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

// 3. Geometría común: Pirámide Hexagonal
// ConeGeometry(radio, altura, segmentosRadiales)
const pyramidGeometry = new THREE.ConeGeometry(1, 2, 6);

// 4. Materiales de diferentes colores
const greenMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const purpleMaterial = new THREE.MeshStandardMaterial({ color: 0x8000ff });
const blueMaterial = new THREE.MeshStandardMaterial({ color: 0x0000ff });

// 5. Crear las tres mallas (Meshes) y posicionarlas
const pyramidGreen = new THREE.Mesh(pyramidGeometry, greenMaterial);
pyramidGreen.position.x = -4; // Izquierda
scene.add(pyramidGreen);

const pyramidPurple = new THREE.Mesh(pyramidGeometry, purpleMaterial);
pyramidPurple.position.x = 0; // Centro
scene.add(pyramidPurple);

const pyramidBlue = new THREE.Mesh(pyramidGeometry, blueMaterial);
pyramidBlue.position.x = 4; // Derecha
scene.add(pyramidBlue);

// 6. Posición de la cámara
camera.position.z = 8;

// 7. Función de animación con velocidades de rotación distintas
function animate() {
    // Pirámide Verde: Rotación estándar
    pyramidGreen.rotation.x += 0.01;
    pyramidGreen.rotation.y += 0.01;

    // Pirámide Morada: Rotación rápida
    pyramidPurple.rotation.y += 0.03;
    pyramidPurple.rotation.z += 0.01;

    // Pirámide Azul: Rotación lenta y elegante
    pyramidBlue.rotation.x += 0.005;
    pyramidBlue.rotation.y += 0.015;

    renderer.render(scene, camera);
}

// Iniciar la animación
renderer.setAnimationLoop(animate);

// Ajuste de ventana dinámico por si se redimensiona el navegador
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});