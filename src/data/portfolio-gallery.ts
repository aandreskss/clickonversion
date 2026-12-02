// Galería de capturas de cada proyecto (escritorio 1440 px y celular 390 px @2x).
// Archivos en /public/portfolio/<slug>/. Generado a partir de capturas de cada sitio.

export interface GalleryShot {
  src: string
  label: string
  device: "desktop" | "mobile"
  w: number
  h: number
}

export const GALLERY: Record<string, GalleryShot[]> = {
  "walaky": [
    {
      src: "/portfolio/walaky/d1-hero.jpg",
      label: "Kit cabello graso · hidratación en puntas",
      device: "desktop",
      w: 1946,
      h: 1946,
    },
    {
      src: "/portfolio/walaky/g1-rutina.jpg",
      label: "Rutina completa del kit",
      device: "desktop",
      w: 1946,
      h: 2433,
    },
    {
      src: "/portfolio/walaky/g2-beneficios.jpg",
      label: "Beneficios del kit",
      device: "desktop",
      w: 1946,
      h: 1946,
    },
    {
      src: "/portfolio/walaky/g3-exfoliante.jpg",
      label: "Exfoliante Capilar",
      device: "desktop",
      w: 1946,
      h: 1946,
    },
    {
      src: "/portfolio/walaky/g4-shampoo.jpg",
      label: "Shampoo Frutal",
      device: "desktop",
      w: 1946,
      h: 1946,
    },
    {
      src: "/portfolio/walaky/g5-tratamiento.jpg",
      label: "Tratamiento Orgánico",
      device: "desktop",
      w: 1946,
      h: 1946,
    },
    {
      src: "/portfolio/walaky/g6-suero.jpg",
      label: "Mini Suero Capilar",
      device: "desktop",
      w: 1946,
      h: 1946,
    },
    {
      src: "/portfolio/walaky/m1-hero.jpg",
      label: "Kit · ambiente",
      device: "mobile",
      w: 1500,
      h: 1000,
    },
  ],
  "clickonversion": [
    {
      "src": "/portfolio/clickonversion/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/clickonversion/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 100
    },
    {
      "src": "/portfolio/clickonversion/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/clickonversion/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/clickonversion/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 649
    },
    {
      "src": "/portfolio/clickonversion/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/clickonversion/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/clickonversion/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/clickonversion/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ],
  "dr-follicle-solutions": [
    {
      "src": "/portfolio/dr-follicle-solutions/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/dr-follicle-solutions/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 113
    },
    {
      "src": "/portfolio/dr-follicle-solutions/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/dr-follicle-solutions/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/dr-follicle-solutions/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 685
    },
    {
      "src": "/portfolio/dr-follicle-solutions/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/dr-follicle-solutions/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/dr-follicle-solutions/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/dr-follicle-solutions/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ],
  "hacienda-los-bucaros": [
    {
      "src": "/portfolio/hacienda-los-bucaros/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 96
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/m5-menu.webp",
      "label": "Móvil · menú",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/hacienda-los-bucaros/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ],
  "medallo-futbol-club": [
    {
      "src": "/portfolio/medallo-futbol-club/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/medallo-futbol-club/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 108
    },
    {
      "src": "/portfolio/medallo-futbol-club/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/medallo-futbol-club/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/medallo-futbol-club/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 429
    },
    {
      "src": "/portfolio/medallo-futbol-club/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/medallo-futbol-club/m5-menu.webp",
      "label": "Móvil · menú",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/medallo-futbol-club/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/medallo-futbol-club/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/medallo-futbol-club/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ],
  "savaya": [
    {
      "src": "/portfolio/savaya/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/savaya/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 123
    },
    {
      "src": "/portfolio/savaya/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/savaya/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/savaya/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 459
    },
    {
      "src": "/portfolio/savaya/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/savaya/m5-menu.webp",
      "label": "Móvil · menú",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/savaya/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/savaya/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/savaya/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ],
  "score-music-finance-pro": [
    {
      "src": "/portfolio/score-music-finance-pro/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/score-music-finance-pro/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 136
    },
    {
      "src": "/portfolio/score-music-finance-pro/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/score-music-finance-pro/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/score-music-finance-pro/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 891
    },
    {
      "src": "/portfolio/score-music-finance-pro/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/score-music-finance-pro/m5-menu.webp",
      "label": "Móvil · menú",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/score-music-finance-pro/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/score-music-finance-pro/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/score-music-finance-pro/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ],
  "zoe-catalogo": [
    {
      "src": "/portfolio/zoe-catalogo/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/zoe-catalogo/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 89
    },
    {
      "src": "/portfolio/zoe-catalogo/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/zoe-catalogo/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/zoe-catalogo/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 417
    },
    {
      "src": "/portfolio/zoe-catalogo/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/zoe-catalogo/m5-menu.webp",
      "label": "Móvil · menú",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/zoe-catalogo/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/zoe-catalogo/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/zoe-catalogo/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ],
  "design-by-bc": [
    {
      "src": "/portfolio/design-by-bc/d1-hero.webp",
      "label": "Header y hero",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/design-by-bc/d0-navbar.webp",
      "label": "Navbar y botones",
      "device": "desktop",
      "w": 1440,
      "h": 101
    },
    {
      "src": "/portfolio/design-by-bc/d2-body.webp",
      "label": "Cuerpo · secciones",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/design-by-bc/d3-body.webp",
      "label": "Cuerpo · contenido",
      "device": "desktop",
      "w": 1440,
      "h": 900
    },
    {
      "src": "/portfolio/design-by-bc/d4-footer.webp",
      "label": "Footer",
      "device": "desktop",
      "w": 1440,
      "h": 434
    },
    {
      "src": "/portfolio/design-by-bc/m1-hero.webp",
      "label": "Móvil · inicio",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/design-by-bc/m5-menu.webp",
      "label": "Móvil · menú",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/design-by-bc/m2-body.webp",
      "label": "Móvil · secciones",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/design-by-bc/m3-body.webp",
      "label": "Móvil · contenido",
      "device": "mobile",
      "w": 780,
      "h": 1688
    },
    {
      "src": "/portfolio/design-by-bc/m4-footer.webp",
      "label": "Móvil · footer",
      "device": "mobile",
      "w": 780,
      "h": 1688
    }
  ]
}

export function getGallery(slug: string): GalleryShot[] {
  return GALLERY[slug] ?? []
}
