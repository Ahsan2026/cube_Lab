import { useEffect, useRef } from "react";
import * as THREE from "three";

function App() {
  const mountRef = useRef(null);

  useEffect(() => { 
    
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#ded2d2"); // background color

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 7;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 1);
    mountRef.current.appendChild(renderer.domElement);

    // Geometry
    const geometry = new THREE.BoxGeometry(3, 3, 3);

    // Materials / Colors
    const materials = [
      new THREE.MeshStandardMaterial({ color: "#b64646" }),
      new THREE.MeshStandardMaterial({ color: "#27b11d" }),
      new THREE.MeshStandardMaterial({ color: "#4b75b1" }),
      new THREE.MeshStandardMaterial({ color: "#c2d44c" }),
      new THREE.MeshStandardMaterial({ color: "#895cab" }),
      new THREE.MeshStandardMaterial({ color: "#1f716d" }),
    ];

    // Mesh
    const cube = new THREE.Mesh(geometry, materials);
    scene.add(cube);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    scene.add(light);

    // Animation
    function animate() {
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();

    //  Window resize handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // Cleanup — safe for StrictMode
    return () => {
      window.removeEventListener("resize", onResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []); // dependency array empty = run once

  return <div ref={mountRef} />;
}

export default App;


 