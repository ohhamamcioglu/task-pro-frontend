export const BOARD_BACKGROUNDS = [
  { id: "none", label: "Remove background" },
  { id: "night", label: "Night" },
  { id: "moon", label: "Moon" },
  { id: "plant", label: "Plant" },
  { id: "rocks", label: "Rocks" },
  { id: "full-moon", label: "Full Moon" },
  { id: "gorge", label: "Gorge" },
  { id: "ocean", label: "Ocean" },
  { id: "milky-way", label: "Milky Way" },
  { id: "clouds", label: "Clouds" },
  { id: "flowers", label: "Flowers" },
  { id: "balloon", label: "Balloon" },
  { id: "kapadokia", label: "Kapadokia" },
  { id: "pink-tree", label: "Pink Tree" },
  { id: "ship", label: "Ship" },
  { id: "unsplash", label: "Unsplash" },
];

export const getBackgroundPreview = (id) => {
  if (!id || id === "none") return null;
  return `/images/background/desktop/${id}-desktop.jpg`;
};
