import { Vector3, Euler } from "three";

export interface MyModelProps {
  name: string;
  fileName?: string;
  url?: string;
  width?: number;
  height?: number;
  modelProps?: { position?: Vector3; rotation?: Euler; scale?: number };
  spinning: boolean;
  animateOpacity?: boolean;
  debug?:boolean
}

// One entry of content/projects.json
export interface ProjectEntry {
  id: string;
  image: string;
  alt: string;
  body: string; // markdown
}

export interface PesePost extends ProjectEntry {
  imgWidth: number;
  imgHeight: number;
}
