/**
 * Datos que Sasha puede completar. Lo que está vacío no se muestra en la web.
 */
export const site = {
  github: "https://github.com/SashaGIT2904",
  linkedin: "https://www.linkedin.com/in/sasha-otero-montero/",

  /** Correo público de contacto. */
  email: "sashaotero5@gmail.com",

  /** Descarga desactivada. Para activarla: PDF en public/cv/ y su ruta aquí. */
  cv: { es: "", en: "" },

  /**
   * Fotos de impresión 3D. Cada una necesita dos archivos en public/maker/:
   * nombre-thumb.webp (480 x 600) y nombre.webp (la ampliación, con su ancho y alto aquí).
   */
  makerPhotos: [
    { file: "armadura", width: 864, height: 1010, es: "Armadura y casco de cosplay", en: "Cosplay armour and helmet" },
    { file: "espada-negra", width: 684, height: 1500, es: "Espada negra con grabados rojos", en: "Black sword with red engravings" },
    { file: "brazo", width: 612, height: 1500, es: "Brazo metalizado con estrella roja", en: "Metallic arm with a red star" },
    { file: "espada-gris", width: 620, height: 1500, es: "Espada con guarda calada", en: "Sword with an openwork guard" },
    { file: "pulpo", width: 810, height: 640, es: "Dado con soporte en forma de pulpo", en: "Die with an octopus stand" },
    { file: "ilustracion", width: 830, height: 620, es: "Ilustración impresa en 3D y enmarcada", en: "Framed 3D-printed illustration" },
  ],
};
