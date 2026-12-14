// Configuración central del sitio. Edita aquí antes de publicar en el dominio definitivo.
export const site = {
  name: 'Valmer Accesorios',
  url: 'https://valmer.webkomagency.com',
  temporal: true, // true = no indexar mientras vive en el subdominio temporal
  preview: false,  // true = muestra la franja de vista previa y las marcas de contenido provisional
  /** WhatsApp público de su bio de Instagram. Confirmar con Valmer que quiere usarlo en el sitio. */
  whatsapp: '573148556012',
  contactFallback: { label: 'DM de Instagram', href: 'https://ig.me/m/valmer_sm' },
  instagram: 'https://www.instagram.com/valmer_sm/',
  city: 'Santa Marta',
  /** Catálogo del panel de Webkom. Vacío = usa la lista de src/data/productos.ts. También se puede dar con la variable PANEL_API. */
  panelApi: '',
};
