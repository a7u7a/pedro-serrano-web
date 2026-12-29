import { useState, useRef, useLayoutEffect } from "react";
import { SpotLight, useHelper, useScroll } from "@react-three/drei";
import {
  SpotLightHelper,
  Object3D,
  SpotLight as SpotLightImpl, // needed to fix ts warning
  Vector2,
  MathUtils,
} from "three";
import { useControls } from "leva";
import { MyModelProps } from "../lib/interfaces";
import { useFrame } from "@react-three/fiber";

const MySpotlight = ({
  name,
  modelProps,
  debug,
}: MyModelProps) => {
  const [target] = useState(() => new Object3D());
  const lightRef = useRef<SpotLightImpl>(null!);
  const targetRef = useRef<Object3D>(null);
  const scroll = useScroll();
  const {
    bias,
    angle,
    intensity,
    decay,
    lightPos,
    targetPos,
    lightY,
    targetY,
    toggle,
  } =
    useControls("SpotLight", {
      toggle: {
        label: "Helper",
        value: true,
      },
      bias: {
        label: "Shadow bias",
        
        value: -0.000010000000000000284,
        min: -0.001,
        max: 0.001,
        step: 0.00001,
        onChange: (v) => {
          lightRef.current!.shadow.bias = v;
        },
        transient: false,
      },
      angle: {
        label: "Angle",
        value: 11.4,
        min: 0,
        max: 60,
        step: 0.001,
      },
      // three r155+ uses physical light units with d^-decay falloff. These
      // values reproduce the old r141 look (intensity 3, legacy linear falloff
      // to `distance`) within ~7% over the light's scroll path.
      intensity: {
        label: "Intensity",
        value: 8.7,
        min: 0,
        max: 50,
        step: 0.1,
      },
      decay: {
        label: "Decay",
        value: 0.2,
        min: 0,
        max: 2,
        step: 0.05,
      },
      lightPos: { label: "Light Pos", value: { x: 0, y: 0 }, step: 0.1 },
      lightY: {
        value: 19,
        min: -30,
        max: 60,
        step: 0.1,
      },
      targetPos: { label: "Target Pos", value: { x: 0, y: 0 }, step: 0.1 },
      targetY: {
        value: 0,
        min: -30,
        max: 30,
        step: 0.1,
      },
    });

  useHelper(toggle && debug && lightRef, SpotLightHelper, "red");

  useLayoutEffect(() => {
    lightRef.current!.angle = MathUtils.degToRad(angle);
    lightRef.current!.shadow.camera.updateProjectionMatrix();
  }, [angle]);

  useFrame(() => {
    lightRef.current!.shadow.mapSize = new Vector2(1024 * 4, 1024 * 4);
    if (!debug) {
      const t = scroll.range(0, 1);
      const p = scroll.range(2 / 3,1 / 3);
      // move light source
      lightRef.current!.position.set(p*1, p * -9 + 18, t * -8);
      lightRef.current!.updateMatrixWorld();
      // move light target
      targetRef.current!.position.set(p * 2, 0, t * 9 - 5.6);
    } else {
      lightRef.current!.position.set(-lightPos.x, lightY, -lightPos.y);
      targetRef.current!.position.set(-targetPos.x, targetY, -targetPos.y);
      lightRef.current!.updateMatrixWorld();
    }
  });

  return (
    <>
      <SpotLight
        castShadow
        shadow-mapSize={[512, 512]}
        ref={lightRef}
        {...modelProps}
        target={target}
        penumbra={0.3}
        distance={23}
        angle={MathUtils.degToRad(angle)}
        shadow-focus={1.6} // key to solve shadow-clipping bug
        anglePower={3}
        intensity={intensity}
        decay={decay}
        attenuation={0}
        radiusTop={5}
        radiusBottom={20}
        opacity={0.5}
      />
      <primitive ref={targetRef} object={target} position={[0, 0, -5]} />
    </>
  );
};
export default MySpotlight;
