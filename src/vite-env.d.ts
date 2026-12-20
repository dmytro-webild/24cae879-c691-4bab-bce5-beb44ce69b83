/* eslint-disable @typescript-eslint/no-explicit-any */
/// <reference types="vite/client" />

declare module "*.css";
declare module "*.svg";
declare module "*.png";

declare namespace Matter {
  export interface Body {
    position: { x: number; y: number };
    angle: number;
    isSleeping?: boolean;
    [key: string]: any;
  }
  export interface Constraint {
    bodyA?: Body | null;
    bodyB?: Body | null;
    [key: string]: any;
  }
}

declare module "matter-js" {
  const MatterObj: {
    Engine: any;
    Bodies: any;
    Body: any;
    Composite: any;
    Constraint: any;
    Sleeping: any;
    Mouse: any;
    MouseConstraint: any;
    [key: string]: any;
  };
  export default MatterObj;
}

declare module "maplibre-gl" {
  export interface Map {
    getContainer(): HTMLElement;
    jumpTo(options: any): void;
    flyTo(options: any): void;
    once(event: string, listener: any): void;
    remove(): void;
    [key: string]: any;
  }
  export interface StyleSpecification {
    [key: string]: any;
  }
  export type MapLibreMap = Map;
  export const setWorkerUrl: (url: string) => void;
  export class Marker {
    constructor(options?: any);
    setLngLat(lnglat: any): this;
    addTo(map: any): this;
    [key: string]: any;
  }
  export const Map: new (options?: any) => Map;
}

interface Window {
  __getVisualEditScript?: () => string;
  __webildEditorInitialized?: boolean;
}
