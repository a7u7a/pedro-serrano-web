import { useControls } from "leva";

interface MyAmbientLightProps {
  textProp: string;
}

const MyAmbientLight = () => {
  const { intensity } = useControls("Ambient Light",{
    intensity: {
      
      // 0.14 before three r155 dropped the implicit PI factor on light intensities
      value: 0.44,
      min: 0,
      max: 1,
      step: 0.01,
    },
    
  });

  return <ambientLight intensity={intensity} />;
};


export default MyAmbientLight;