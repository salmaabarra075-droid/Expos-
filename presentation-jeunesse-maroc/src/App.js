import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls, PerspectiveCamera, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import './App.css';

function AnimatedSphere({ position, color, speed = 1 }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[0.5, 32, 32]} position={position}>
        <MeshDistortMaterial color={color} distort={0.3} speed={2} />
      </Sphere>
    </Float>
  );
}

function Slide1() {
  return (
    <group>
      <Text
        position={[0, 2, 0]}
        fontSize={0.8}
        color="#FF6B6B"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        La Jeunesse Marocaine
      </Text>
      
      <Text
        position={[0, 1, 0]}
        fontSize={0.4}
        color="#4ECDC4"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        Moteur du Changement Social
      </Text>

      <AnimatedSphere position={[-3, 0, -2]} color="#FF6B6B" speed={1} />
      <AnimatedSphere position={[3, 0, -2]} color="#4ECDC4" speed={1.2} />
      <AnimatedSphere position={[0, -1.5, -2]} color="#FFE66D" speed={0.8} />
    </group>
  );
}

function Slide2() {
  return (
    <group>
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.6}
        color="#FF6B6B"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        Éducation et Innovation
      </Text>
      
      <Text
        position={[0, 1.5, 0]}
        fontSize={0.3}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        maxWidth={7}
        lineHeight={1.5}
      >
        • Accès à l'éducation moderne{'\n'}
        • Développement des compétences numériques{'\n'}
        • Innovation technologique{'\n'}
        • Entrepreneuriat jeune
      </Text>

      <AnimatedSphere position={[-2.5, -0.5, -1]} color="#4ECDC4" speed={1.5} />
      <AnimatedSphere position={[2.5, -0.5, -1]} color="#95E1D3" speed={1.3} />
    </group>
  );
}

function Slide3() {
  return (
    <group>
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.6}
        color="#4ECDC4"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        Engagement Social
      </Text>
      
      <Text
        position={[0, 1.5, 0]}
        fontSize={0.3}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        maxWidth={7}
        lineHeight={1.5}
      >
        • Participation citoyenne active{'\n'}
        • Bénévolat et solidarité{'\n'}
        • Protection de l'environnement{'\n'}
        • Promotion des valeurs culturelles
      </Text>

      <AnimatedSphere position={[-3, -0.5, -1]} color="#FFE66D" speed={1.2} />
      <AnimatedSphere position={[0, -0.5, -1]} color="#FF6B6B" speed={1.4} />
      <AnimatedSphere position={[3, -0.5, -1]} color="#A8E6CF" speed={1.1} />
    </group>
  );
}

function Slide4() {
  return (
    <group>
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.6}
        color="#FFE66D"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        Culture et Identité
      </Text>
      
      <Text
        position={[0, 1.5, 0]}
        fontSize={0.3}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        maxWidth={7}
        lineHeight={1.5}
      >
        • Préservation du patrimoine marocain{'\n'}
        • Fusion tradition et modernité{'\n'}
        • Expression artistique diverse{'\n'}
        • Rayonnement culturel international
      </Text>

      <AnimatedSphere position={[-2, -0.5, -1]} color="#FF6B6B" speed={1.3} />
      <AnimatedSphere position={[2, -0.5, -1]} color="#4ECDC4" speed={1.6} />
    </group>
  );
}

function Slide5() {
  return (
    <group>
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.6}
        color="#A8E6CF"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        Défis et Opportunités
      </Text>
      
      <Text
        position={[0, 1.5, 0]}
        fontSize={0.3}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
        maxWidth={7}
        lineHeight={1.5}
      >
        • Emploi et insertion professionnelle{'\n'}
        • Développement des régions{'\n'}
        • Leadership et gouvernance{'\n'}
        • Vision 2030 du Maroc
      </Text>

      <AnimatedSphere position={[-2.5, -0.5, -1]} color="#95E1D3" speed={1.4} />
      <AnimatedSphere position={[2.5, -0.5, -1]} color="#FFE66D" speed={1.2} />
    </group>
  );
}

function Slide6() {
  return (
    <group>
      <Text
        position={[0, 2, 0]}
        fontSize={0.7}
        color="#FF6B6B"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
      >
        L'Avenir du Maroc
      </Text>
      
      <Text
        position={[0, 0.8, 0]}
        fontSize={0.35}
        color="#4ECDC4"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
        lineHeight={1.5}
      >
        La jeunesse est la clé{'\n'}
        du développement durable{'\n'}
        et de la prospérité nationale
      </Text>

      <AnimatedSphere position={[-3, -1, -2]} color="#FF6B6B" speed={1} />
      <AnimatedSphere position={[0, -1, -2]} color="#4ECDC4" speed={1.2} />
      <AnimatedSphere position={[3, -1, -2]} color="#FFE66D" speed={0.9} />
      <AnimatedSphere position={[-1.5, -2, -2]} color="#A8E6CF" speed={1.1} />
      <AnimatedSphere position={[1.5, -2, -2]} color="#95E1D3" speed={1.3} />
    </group>
  );
}

function Scene({ currentSlide }) {
  const slides = [
    <Slide1 key="slide1" />,
    <Slide2 key="slide2" />,
    <Slide3 key="slide3" />,
    <Slide4 key="slide4" />,
    <Slide5 key="slide5" />,
    <Slide6 key="slide6" />
  ];

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls enableZoom={false} enablePan={false} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4ECDC4" />
      {slides[currentSlide]}
    </>
  );
}

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <div className="App">
      <Canvas>
        <Scene currentSlide={currentSlide} />
      </Canvas>
      
      <div className="controls">
        <button onClick={prevSlide} className="nav-button">
          ← Précédent
        </button>
        <div className="slide-indicator">
          {currentSlide + 1} / {totalSlides}
        </div>
        <button onClick={nextSlide} className="nav-button">
          Suivant →
        </button>
      </div>

      <div className="slide-dots">
        {[...Array(totalSlides)].map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
