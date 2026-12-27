// The seven places on the 3D map. The order here is also the "Next" tour order.
// Positions are [across, down] as seen on screen: [0, 0] is the center chip.

export type StationId =
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "achievements"
  | "resume"
  | "contact";

export type Station = {
  id: StationId;
  label: string;
  wide: [number, number]; // laptop / tablet layout
  tall: [number, number]; // phone layout
};

export const STATIONS: Station[] = [
  { id: "about", label: "About", wide: [7.2, 5.4], tall: [3.8, 9.5] },
  { id: "skills", label: "Skills", wide: [-1.2, 5], tall: [-3.8, 9.5] },
  { id: "projects", label: "Projects", wide: [0.6, -5.6], tall: [0, -11] },
  { id: "experience", label: "Experience", wide: [-10.8, 2.2], tall: [-4, 2.2] },
  { id: "achievements", label: "Achievements", wide: [-8.2, -3.4], tall: [-4, -5] },
  { id: "resume", label: "Resume", wide: [12.6, 0.3], tall: [4, 2.2] },
  { id: "contact", label: "Contact", wide: [8.6, -4.6], tall: [4, -5] }
];

// Screen space kept free for the header, buttons and panel, in pixels.
export type Insets = { top: number; right: number; bottom: number; left: number };
