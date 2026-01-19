
export interface Destination {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  pathPoint: number; // Value from 0 to 1 representing position along the SVG path
  details: string[];
}

export interface MapCoords {
  x: number;
  y: number;
}
