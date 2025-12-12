import React, { useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import * as THREE from "three";

export default function ParkingSpace3DView({ spaceType = "outdoor" }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Add blue/purple glow lights (huly.io style)
    const blueLight = new THREE.PointLight(0x3b82f6, 2, 20);
    blueLight.position.set(-5, 5, 0);
    scene.add(blueLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 2, 20);
    purpleLight.position.set(5, 5, 0);
    scene.add(purpleLight);

    // Ground (parking space)
    const groundGeometry = new THREE.PlaneGeometry(10, 6);
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.8,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Parking lines
    const lineGeometry = new THREE.BoxGeometry(0.1, 0.01, 6);
    const lineMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
    
    const line1 = new THREE.Mesh(lineGeometry, lineMaterial);
    line1.position.set(-2.5, 0.01, 0);
    scene.add(line1);
    
    const line2 = new THREE.Mesh(lineGeometry, lineMaterial);
    line2.position.set(2.5, 0.01, 0);
    scene.add(line2);

    // Create simple car
    const carGroup = new THREE.Group();
    
    // Car body
    const bodyGeometry = new THREE.BoxGeometry(2, 1, 4);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.8,
      roughness: 0.2,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.5;
    body.castShadow = true;
    carGroup.add(body);

    // Car roof
    const roofGeometry = new THREE.BoxGeometry(1.8, 0.8, 2.5);
    const roof = new THREE.Mesh(roofGeometry, bodyMaterial);
    roof.position.set(0, 1.3, -0.3);
    roof.castShadow = true;
    carGroup.add(roof);

    // Wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 16);
    const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a });
    
    const wheelPositions = [
      [-0.9, 0.3, 1.3],
      [0.9, 0.3, 1.3],
      [-0.9, 0.3, -1.3],
      [0.9, 0.3, -1.3],
    ];
    
    wheelPositions.forEach(pos => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(...pos);
      wheel.castShadow = true;
      carGroup.add(wheel);
    });

    // Headlights
    const headlightGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const headlightMaterial = new THREE.MeshStandardMaterial({
      color: 0xffff00,
      emissive: 0xffff00,
      emissiveIntensity: 2,
    });
    
    const headlight1 = new THREE.Mesh(headlightGeometry, headlightMaterial);
    headlight1.position.set(-0.7, 0.6, 2.1);
    carGroup.add(headlight1);
    
    const headlight2 = new THREE.Mesh(headlightGeometry, headlightMaterial);
    headlight2.position.set(0.7, 0.6, 2.1);
    carGroup.add(headlight2);

    carGroup.position.y = 0.01;
    scene.add(carGroup);
    carRef.current = carGroup;

    // Add roof/cover if applicable
    if (spaceType === "covered" || spaceType === "garage") {
      const roofGeometry = new THREE.BoxGeometry(10, 0.2, 6);
      const roofMaterial = new THREE.MeshStandardMaterial({
        color: 0x2a2a2a,
        transparent: true,
        opacity: 0.8,
      });
      const parkingRoof = new THREE.Mesh(roofGeometry, roofMaterial);
      parkingRoof.position.y = 4;
      scene.add(parkingRoof);

      // Support pillars
      const pillarGeometry = new THREE.BoxGeometry(0.3, 4, 0.3);
      const pillarMaterial = new THREE.MeshStandardMaterial({ color: 0x2a2a2a });
      
      const pillarPositions = [
        [-4.5, 2, -2.5],
        [4.5, 2, -2.5],
        [-4.5, 2, 2.5],
        [4.5, 2, 2.5],
      ];
      
      pillarPositions.forEach(pos => {
        const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
        pillar.position.set(...pos);
        scene.add(pillar);
      });
    }

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Gentle rotation
      if (carRef.current) {
        carRef.current.rotation.y += 0.005;
      }
      
      // Camera orbit
      const time = Date.now() * 0.0005;
      camera.position.x = Math.cos(time) * 8;
      camera.position.z = Math.sin(time) * 8;
      camera.lookAt(0, 0, 0);
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [spaceType]);

  const handleReset = () => {
    if (cameraRef.current) {
      cameraRef.current.position.set(5, 5, 5);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  return (
    <Card className="border-0 shadow-lg overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <span className="text-2xl">🚗</span>
            3D Virtual Preview
          </CardTitle>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset View
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div 
          ref={mountRef} 
          className="w-full h-[400px] bg-black rounded-b-xl"
          style={{ cursor: "grab" }}
        />
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
          <p className="text-sm text-slate-600 text-center">
            <span className="font-semibold">Interactive 3D View:</span> The camera automatically rotates to show all angles
          </p>
        </div>
      </CardContent>
    </Card>
  );
}