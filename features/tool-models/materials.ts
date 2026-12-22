export const MATERIALS = {
  teal: { red: 0.02, green: 0.5, blue: 0.46, shine: 0.5 },
  amber: { red: 0.97, green: 0.68, blue: 0.2, shine: 0.45 },
  charcoal: { red: 0.24, green: 0.26, blue: 0.27, shine: 0.25 },
  metal: { red: 0.76, green: 0.79, blue: 0.81, shine: 0.9 },
  wood: { red: 0.76, green: 0.54, blue: 0.33, shine: 0.15 },
  clay: { red: 0.8, green: 0.42, blue: 0.28, shine: 0.1 },
  cream: { red: 0.95, green: 0.94, blue: 0.9, shine: 0.2 },
  leaf: { red: 0.3, green: 0.62, blue: 0.32, shine: 0.25 },
}

export type Material = keyof typeof MATERIALS
export type Accent = Extract<Material, "teal" | "amber">
