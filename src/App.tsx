import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { TrainModel } from './TrainModel';
import { UI } from './UI';

function App() {
  const [trainColor, setTrainColor] = useState('original');
  const [activeBrand, setActiveBrand] = useState('none');
  const [doorWindowColor, setDoorWindowColor] = useState('original');

  return (
    <div className="w-full h-full relative">

      <UI
        trainColor={trainColor}
        setTrainColor={setTrainColor}
        activeBrand={activeBrand}
        setActiveBrand={setActiveBrand}
        doorWindowColor={doorWindowColor}
        setDoorWindowColor={setDoorWindowColor}
      />
      <Canvas shadows camera={{ position: [10, 5, 10], fov: 45 }}>
        <color attach="background" args={['#1a1a1a']} />

        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

        <Suspense fallback={null}>
          <TrainModel
            color={trainColor}
            brand={activeBrand}
            doorWindowColor={doorWindowColor}
            position={[0, -1.5, 0]}
          />
          <Environment preset="city" />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        </Suspense>

        <OrbitControls
          makeDefault
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          enableZoom={true}
        />
      </Canvas>

    </div>
  );
}

export default App;
