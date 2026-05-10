import React, { useState, useEffect, useRef, Suspense } from 'react';
import * as THREE from 'three';

// API Configuration
const API_URL = 'http://localhost:3000/api';

// Custom Hook for Authentication
const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userData', JSON.stringify(data.user));
        setUser(data.user);
        return { success: true };
      }
      return { success: false, error: data.message };
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userData', JSON.stringify(data.user));
        setUser(data.user);
        return { success: true };
      }
      return { success: false, error: data.message };
    } catch (error) {
      return { success: false, error: 'Network error' };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
  };

  return { user, loading, login, register, logout };
};

// Login Component
const LoginPage = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    const result = await onLogin(email, password);
    setIsLoading(false);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen flex" style={{
      background: 'linear-gradient(135deg, #1a1410 0%, #2d2419 50%, #1a1410 100%)',
      fontFamily: "'Crimson Pro', Georgia, serif"
    }}>
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px'
          }}
        />
        <div className="relative z-10 flex flex-col justify-center items-start p-16 text-white">
          <div className="mb-8">
            <div className="text-6xl font-bold mb-2 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Artisan
            </div>
            <div className="text-2xl tracking-widest opacity-80" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              FURNITURE STUDIO
            </div>
          </div>
          <p className="text-xl leading-relaxed opacity-90 max-w-md">
            Design bespoke furniture pieces with our immersive 3D visualization platform.
            Craft spaces that tell your story.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-70 uppercase tracking-wider">Designs</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">12K+</div>
              <div className="text-sm opacity-70 uppercase tracking-wider">Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9</div>
              <div className="text-sm opacity-70 uppercase tracking-wider">Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Welcome Back
            </h1>
            <p className="text-gray-400">Enter your credentials to access your workspace</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg font-semibold hover:from-amber-700 hover:to-amber-800 transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-400">
              Don't have an account?{' '}
              <button
                onClick={onSwitchToRegister}
                className="text-amber-500 hover:text-amber-400 font-semibold transition-colors"
              >
                Create Account
              </button>
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-xs text-gray-500 text-center">
              Demo credentials: demo@artisan.com / demo123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Register Component
const RegisterPage = ({ onRegister, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    const result = await onRegister(name, email, password);
    setIsLoading(false);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{
      background: 'linear-gradient(135deg, #1a1410 0%, #2d2419 50%, #1a1410 100%)',
      fontFamily: "'Crimson Pro', Georgia, serif"
    }}>
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Create Account
          </h1>
          <p className="text-gray-400">Join our community of furniture designers</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg font-semibold hover:from-amber-700 hover:to-amber-800 transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-400">
            Already have an account?{' '}
            <button
              onClick={onSwitchToLogin}
              className="text-amber-500 hover:text-amber-400 font-semibold transition-colors"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

// Home Page Component
const HomePage = ({ user, onLogout, onNavigateToDesigner }) => {
  const [furnitureItems, setFurnitureItems] = useState([]);

  useEffect(() => {
    // Fetch furniture catalog
    fetch(`${API_URL}/furniture`)
      .then(res => res.json())
      .then(data => setFurnitureItems(data.furniture || []));
  }, []);

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(to bottom, #f5f1eb 0%, #e8e0d5 100%)',
      fontFamily: "'Crimson Pro', Georgia, serif"
    }}>
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Artisan
            </div>
            <span className="text-sm opacity-60 tracking-widest" style={{ fontFamily: "'Inter', sans-serif" }}>
              STUDIO
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <span className="text-gray-700">Welcome, {user.name}</span>
            <button
              onClick={onLogout}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Design Your Dream Furniture
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our collection and customize every detail in stunning 3D.
            Your vision, perfectly crafted.
          </p>
        </div>

        {/* Furniture Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {furnitureItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
              onClick={() => onNavigateToDesigner(item)}
            >
              <div className="aspect-square bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center overflow-hidden">
                <div className="text-6xl opacity-30">🪑</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.name}
                </h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-700 font-semibold">
                    Starting at ₹{item.basePrice*83}
                  </span>
                  <button className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-semibold hover:bg-amber-700 transition-colors">
                    Customize
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {furnitureItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500">Loading furniture catalog...</p>
          </div>
        )}
      </div>
    </div>
  );
};

// 3D Furniture Visualizer Component
const FurnitureVisualizer = ({ furniture, onBack }) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const furnitureRef = useRef(null);
  const animationFrameRef = useRef(null);

  const [customization, setCustomization] = useState({
    material: 'wood-oak',
    color: '#8B4513',
    dimensions: {
      width: 1,
      height: 1,
      depth: 1
    }
  });

  const [isRotating, setIsRotating] = useState(true);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f1eb);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(3, 2, 3);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(0xffd9a8, 0.3);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);

    // Ground plane
    const groundGeometry = new THREE.PlaneGeometry(10, 10);
    const groundMaterial = new THREE.ShadowMaterial({ opacity: 0.2 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Grid helper
    const gridHelper = new THREE.GridHelper(10, 20, 0xcccccc, 0xe0e0e0);
    scene.add(gridHelper);

    // Create furniture based on type
    createFurniture(scene, furniture.type);

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      if (isRotating && furnitureRef.current) {
        furnitureRef.current.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Handle window resize
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [furniture.type, isRotating]);

  // Update furniture when customization changes
  useEffect(() => {
    if (sceneRef.current && furnitureRef.current) {
      updateFurnitureMaterial(furnitureRef.current, customization);
      updateFurnitureDimensions(furnitureRef.current, customization.dimensions);
    }
  }, [customization]);

  const createFurniture = (scene, type) => {
    const group = new THREE.Group();

    if (type === 'chair') {
      // Chair seat
      const seatGeometry = new THREE.BoxGeometry(1, 0.1, 1);
      const seatMaterial = new THREE.MeshStandardMaterial({
        color: customization.color,
        roughness: 0.7,
        metalness: 0.1
      });
      const seat = new THREE.Mesh(seatGeometry, seatMaterial);
      seat.position.y = 0.5;
      seat.castShadow = true;
      group.add(seat);

      // Chair back
      const backGeometry = new THREE.BoxGeometry(1, 1, 0.1);
      const back = new THREE.Mesh(backGeometry, seatMaterial);
      back.position.set(0, 1, -0.45);
      back.castShadow = true;
      group.add(back);

      // Chair legs
      const legGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8);
      const positions = [
        [-0.4, 0.25, -0.4],
        [0.4, 0.25, -0.4],
        [-0.4, 0.25, 0.4],
        [0.4, 0.25, 0.4]
      ];
      positions.forEach(pos => {
        const leg = new THREE.Mesh(legGeometry, seatMaterial);
        leg.position.set(...pos);
        leg.castShadow = true;
        group.add(leg);
      });
    } else if (type === 'table') {
      // Table top
      const topGeometry = new THREE.BoxGeometry(2, 0.1, 1.2);
      const topMaterial = new THREE.MeshStandardMaterial({
        color: customization.color,
        roughness: 0.6,
        metalness: 0.2
      });
      const top = new THREE.Mesh(topGeometry, topMaterial);
      top.position.y = 0.75;
      top.castShadow = true;
      group.add(top);

      // Table legs
      const legGeometry = new THREE.BoxGeometry(0.08, 0.7, 0.08);
      const positions = [
        [-0.9, 0.35, -0.5],
        [0.9, 0.35, -0.5],
        [-0.9, 0.35, 0.5],
        [0.9, 0.35, 0.5]
      ];
      positions.forEach(pos => {
        const leg = new THREE.Mesh(legGeometry, topMaterial);
        leg.position.set(...pos);
        leg.castShadow = true;
        group.add(leg);
      });
    } else if (type === 'sofa') {
      // Sofa base
      const baseGeometry = new THREE.BoxGeometry(2.5, 0.6, 1);
      const baseMaterial = new THREE.MeshStandardMaterial({
        color: customization.color,
        roughness: 0.8,
        metalness: 0.05
      });
      const base = new THREE.Mesh(baseGeometry, baseMaterial);
      base.position.y = 0.3;
      base.castShadow = true;
      group.add(base);

      // Sofa back
      const backGeometry = new THREE.BoxGeometry(2.5, 0.8, 0.3);
      const back = new THREE.Mesh(backGeometry, baseMaterial);
      back.position.set(0, 0.8, -0.35);
      back.castShadow = true;
      group.add(back);

      // Armrests
      const armGeometry = new THREE.BoxGeometry(0.3, 0.6, 1);
      const leftArm = new THREE.Mesh(armGeometry, baseMaterial);
      leftArm.position.set(-1.1, 0.6, 0);
      leftArm.castShadow = true;
      group.add(leftArm);

      const rightArm = new THREE.Mesh(armGeometry, baseMaterial);
      rightArm.position.set(1.1, 0.6, 0);
      rightArm.castShadow = true;
      group.add(rightArm);
    } else {
      // Default cube furniture
      const geometry = new THREE.BoxGeometry(1, 1, 1);
      const material = new THREE.MeshStandardMaterial({
        color: customization.color,
        roughness: 0.7,
        metalness: 0.1
      });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.y = 0.5;
      cube.castShadow = true;
      group.add(cube);
    }

    furnitureRef.current = group;
    scene.add(group);
  };

  const updateFurnitureMaterial = (furnitureGroup, customization) => {
    furnitureGroup.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material.color.set(customization.color);

        // Update material properties based on material type
        if (customization.material.includes('wood')) {
          child.material.roughness = 0.7;
          child.material.metalness = 0.1;
        } else if (customization.material.includes('metal')) {
          child.material.roughness = 0.3;
          child.material.metalness = 0.9;
        } else if (customization.material.includes('fabric')) {
          child.material.roughness = 0.9;
          child.material.metalness = 0.0;
        }
      }
    });
  };

  const updateFurnitureDimensions = (furnitureGroup, dimensions) => {
    furnitureGroup.scale.set(dimensions.width, dimensions.height, dimensions.depth);
  };

  const materials = [
    { id: 'wood-oak', name: 'Oak Wood', color: '#8B4513' },
    { id: 'wood-walnut', name: 'Walnut Wood', color: '#5C4033' },
    { id: 'wood-maple', name: 'Maple Wood', color: '#D4A574' },
    { id: 'metal-steel', name: 'Steel', color: '#A8A9AD' },
    { id: 'metal-brass', name: 'Brass', color: '#B5A642' },
    { id: 'fabric-gray', name: 'Gray Fabric', color: '#6B6B6B' },
    { id: 'fabric-blue', name: 'Blue Fabric', color: '#4A5F7F' },
    { id: 'fabric-beige', name: 'Beige Fabric', color: '#C9B89A' }
  ];

  const handleSaveDesign = async () => {
    const token = localStorage.getItem('authToken');
    try {
      await fetch(`${API_URL}/designs/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          furnitureId: furniture.id,
          customization
        })
      });
      alert('Design saved successfully!');
    } catch (error) {
      alert('Failed to save design');
    }
  };

  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(to bottom, #f5f1eb 0%, #e8e0d5 100%)',
      fontFamily: "'Crimson Pro', Georgia, serif"
    }}>
      {/* Top Navigation */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <span>←</span>
            <span>Back to Gallery</span>
          </button>
          <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            {furniture.name}
          </div>
          <button
            onClick={handleSaveDesign}
            className="px-6 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-colors"
          >
            Save Design
          </button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-73px)]">
        {/* 3D Viewer */}
        <div className="flex-1 relative">
          <div ref={mountRef} className="w-full h-full" />

          {/* Rotation Control */}
          <div className="absolute bottom-8 right-8">
            <button
              onClick={() => setIsRotating(!isRotating)}
              className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg hover:bg-white transition-colors"
            >
              {isRotating ? '⏸ Pause Rotation' : '▶ Auto Rotate'}
            </button>
          </div>
        </div>

        {/* Customization Panel */}
        <div className="w-96 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-6 space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Customize
              </h2>
              <p className="text-gray-600">Personalize every detail of your furniture</p>
            </div>

            {/* Material Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700">
                Material & Finish
              </label>
              <div className="grid grid-cols-2 gap-3">
                {materials.map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => setCustomization(prev => ({
                      ...prev,
                      material: mat.id,
                      color: mat.color
                    }))}
                    className={`p-3 border-2 rounded-lg text-left transition-all ${customization.material === mat.id
                        ? 'border-amber-600 bg-amber-50'
                        : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full mb-2"
                      style={{ backgroundColor: mat.color }}
                    />
                    <div className="text-sm font-medium">{mat.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Color */}
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700">
                Custom Color
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={customization.color}
                  onChange={(e) => setCustomization(prev => ({
                    ...prev,
                    color: e.target.value
                  }))}
                  className="w-16 h-16 rounded-lg border-2 border-gray-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={customization.color}
                  onChange={(e) => setCustomization(prev => ({
                    ...prev,
                    color: e.target.value
                  }))}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Dimensions */}
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700">
                Dimensions (Scale)
              </label>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Width</span>
                    <span className="text-sm font-semibold">{customization.dimensions.width.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={customization.dimensions.width}
                    onChange={(e) => setCustomization(prev => ({
                      ...prev,
                      dimensions: { ...prev.dimensions, width: parseFloat(e.target.value) }
                    }))}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Height</span>
                    <span className="text-sm font-semibold">{customization.dimensions.height.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={customization.dimensions.height}
                    onChange={(e) => setCustomization(prev => ({
                      ...prev,
                      dimensions: { ...prev.dimensions, height: parseFloat(e.target.value) }
                    }))}
                    className="w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">Depth</span>
                    <span className="text-sm font-semibold">{customization.dimensions.depth.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={customization.dimensions.depth}
                    onChange={(e) => setCustomization(prev => ({
                      ...prev,
                      dimensions: { ...prev.dimensions, depth: parseFloat(e.target.value) }
                    }))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Price Estimate */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Base Price</span>
                <span className="font-semibold">₹{furniture.basePrice * 83}</span>
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-600">Customization</span>
                <span className="font-semibold">₹{50 * 83}</span>
              </div>

              <div className="flex justify-between items-center text-lg font-bold pt-4 border-t border-gray-200">
                <span>Total Price</span>
                <span className="text-amber-700">
                  ₹{(furniture.basePrice + 50) * 83}
                </span>
              </div>
            </div>

            <button className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg font-semibold hover:from-amber-700 hover:to-amber-800 transition-all">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function FurniturePlatform() {
  const { user, loading, login, register, logout } = useAuth();
  const [showRegister, setShowRegister] = useState(false);
  const [selectedFurniture, setSelectedFurniture] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-amber-100">
        <div className="text-2xl font-semibold text-gray-700">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return showRegister ? (
      <RegisterPage
        onRegister={register}
        onSwitchToLogin={() => setShowRegister(false)}
      />
    ) : (
      <LoginPage
        onLogin={login}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  if (selectedFurniture) {
    return (
      <FurnitureVisualizer
        furniture={selectedFurniture}
        onBack={() => setSelectedFurniture(null)}
      />
    );
  }

  return (
    <HomePage
      user={user}
      onLogout={logout}
      onNavigateToDesigner={(furniture) => setSelectedFurniture(furniture)}
    />
  );
}
