// Piezas y fotos tomadas del Instagram de Valmer (@valmer_sm), dic 2026.
// Nombres: los de sus publicaciones cuando los da; los demás son descriptivos, para que Valmer los ajuste.
// Sin precios: Valmer los da por chat. Material: solo se indica cuando ella lo dijo.
import { site } from '../site.config';
// Con el panel de Webkom, las categorías las crea el negocio, así que el código de categoría es texto libre.
export type CatSlug = string;
export type Categoria = { slug: CatSlug; nombre: string; intro: string; portada: string };
const categoriasLocales: Categoria[] = [
  { slug: 'collares', nombre: 'Collares', intro: 'Cadenas finas, dijes de trébol, corazones y perlas para llevar todos los días o para regalar.', portada: 'collar-trebol-negro' },
  { slug: 'aretes', nombre: 'Aretes', intro: 'Topos que brillan, argollas con forma y piezas del mar, cada par en su tarjeta Valmer.', portada: 'topos-estrella-mar' },
  { slug: 'pulseras-y-anillos', nombre: 'Pulseras y anillos', intro: 'Brazaletes rígidos, pulseras de brillantes y anillos para combinar entre sí.', portada: 'pulsera-tenis' },
];
export type Producto = {
  slug: string; nombre: string; cat: CatSlug; detalle: string; frase?: string;
  fotos: { src: string; alt: string }[]; ig?: string; etiqueta?: string; variantes?: string[]; nuevo?: boolean;
  agotado?: boolean; precio?: string;
};
const ig = (p: string) => `https://www.instagram.com/valmer_sm/${p}/`;
const f = (src: string, alt: string) => ({ src, alt });
const productosLocales: Producto[] = [
  // Collares
  { slug: 'collar-corazon-cristal', nombre: 'Collar Corazón de Cristal', cat: 'collares', nuevo: true, detalle: 'Dije de cristal en forma de corazón, en cadena de bolitas dorada.', fotos: [f('collar-corazon-cristal', 'Collar dorado de cadena de bolitas con dije de cristal en forma de corazón sobre tela vino')], ig: ig('p/Dg01UcsT9zc') },
  { slug: 'collar-noir', nombre: 'Collar Noir', cat: 'collares', nuevo: true, detalle: 'Dije de trébol negro con brillantes, en cadena dorada.', frase: 'Un accesorio que habla por sí solo.', fotos: [f('collar-noir', 'Collar con dije de trébol negro puesto sobre una blusa azul')], ig: ig('reel/Dgp49v9Tc6M') },
  { slug: 'cadena-corazon', nombre: 'Cadena Corazón', cat: 'collares', nuevo: true, etiqueta: 'Unidades limitadas', detalle: 'Corazón calado en dorado, en cadena fina.', frase: 'Envíale este video sin decir nada y deja que haga el resto.', fotos: [f('cadena-corazon', 'Cadena dorada con dije de corazón calado puesta sobre una blusa azul')], ig: ig('reel/DgYnRWnTaMF') },
  { slug: 'cadena-corazon-liso', nombre: 'Cadena Corazoncito', cat: 'collares', detalle: 'Corazón liso pequeño en cadena fina dorada.', frase: 'Un corazón para llevar cerquita siempre.', fotos: [f('cadena-corazon-liso', 'Dos cadenas doradas con un corazón pequeño, cada una en su tarjeta Valmer')], ig: ig('reel/DcL4H7hTDWy') },
  { slug: 'collar-trebol-negro', nombre: 'Collar Trébol Negro', cat: 'collares', detalle: 'Trébol negro con borde dorado, en cadena torzal.', frase: 'Detalles que hacen la diferencia.', fotos: [f('collar-trebol-negro', 'Collar de cadena torzal dorada con dije de trébol negro sobre cuero café')], ig: ig('reel/DdFJS4KThIn') },
  { slug: 'collar-trebol-blanco', nombre: 'Collar Cinco Tréboles', cat: 'collares', detalle: 'Cadena dorada con cinco tréboles blancos.', fotos: [f('collar-trebol-blanco', 'Collar dorado con cinco tréboles blancos puesto sobre el cuello')], ig: ig('p/DcY_M25FgHg') },
  { slug: 'collar-perlas-corazon', nombre: 'Collar Perlas y Corazón', cat: 'collares', detalle: 'Perlas con detalles dorados y un corazón perlado al centro.', fotos: [f('collar-perlas-corazon', 'Collar de perlas con detalles dorados y dije de corazón perlado puesto')], ig: ig('reel/Dbt846CzQ2F') },
  { slug: 'collar-perlas', nombre: 'Collar de Perlas y Piedras', cat: 'collares', detalle: 'Perlas, piedras de colores y cierre de argolla dorada.', fotos: [f('collar-perlas', 'Collar largo de perlas con piedras de colores y cierre dorado sobre una camiseta blanca')], ig: ig('p/De7h5rqTmhP') },
  { slug: 'collar-corazon-azul', nombre: 'Collar Corazón Azul', cat: 'collares', detalle: 'Bolas azul cielo con un corazón grande y cierre dorado.', fotos: [f('collar-corazon-azul', 'Collar de bolas azul cielo con dije de corazón sobre una tarjeta Valmer')], ig: ig('p/Db3z_IglqWd') },
  { slug: 'collar-delfin', nombre: 'Collar Delfín', cat: 'collares', detalle: 'Delfín dorado en cadena de bolitas.', fotos: [f('collar-delfin', 'Collar con dije de delfín dorado sobre la palma de una mano')], ig: ig('p/Dfp4vubTKXF') },
  { slug: 'set-tortuga', nombre: 'Set Tortuga', cat: 'collares', etiqueta: 'Set', detalle: 'Collar y topos de tortuga en dorado, para llevar juntos.', fotos: [f('set-tortuga', 'Collar y topos dorados en forma de tortuga sobre un plato blanco')], ig: ig('p/DgD7WiQTI0m') },
  // Aretes
  { slug: 'topos-trebol', nombre: 'Topos Trébol', cat: 'aretes', nuevo: true, detalle: 'Trébol de brillantes que cae de un topo pequeño.', frase: 'Ese detalle que transforma cualquier look de noche en segundos.', fotos: [f('topos-trebol', 'Aretes de trébol con brillantes en una tarjeta vino de Valmer'), f('topos-trebol-puesto', 'Arete de trébol con brillantes puesto en la oreja')], ig: ig('reel/DgdlvXVTjYT') },
  { slug: 'topos-estrella-mar', nombre: 'Topos Estrella de Mar', cat: 'aretes', detalle: 'Estrellas de mar grandes en dorado brillante.', fotos: [f('topos-estrella-mar', 'Aretes dorados en forma de estrella de mar en su tarjeta Valmer sobre piedra clara')], ig: ig('p/Dc_OOjSFmOB') },
  { slug: 'argollas-flor', nombre: 'Argollas Flor', cat: 'aretes', detalle: 'Argollas pequeñas con una flor dorada de pétalos texturizados.', fotos: [f('argollas-flor', 'Argollas doradas pequeñas con flor sobre una superficie clara')], ig: ig('p/DdCbBbcFvPh') },
  { slug: 'argollas-trenzadas', nombre: 'Argollas Trenzadas', cat: 'aretes', detalle: 'Argollas doradas con textura de cordón trenzado.', fotos: [f('argollas-trenzadas', 'Argollas doradas trenzadas sobre cuero café')], ig: ig('p/Dcqv3SdzXBk') },
  { slug: 'argollas-onda', nombre: 'Argollas Onda', cat: 'aretes', detalle: 'Media argolla ondulada en dorado, con interior blanco perlado.', fotos: [f('argollas-onda', 'Medias argollas onduladas doradas con interior blanco sobre tela vino')], ig: ig('p/DeCZxCDFkjg') },
  { slug: 'argollas-colores', nombre: 'Argollas de Colores', cat: 'aretes', detalle: 'Argollas doradas con piedras rectangulares de colores.', fotos: [f('argollas-colores', 'Par de argollas doradas con piedras rectangulares de colores')], ig: ig('p/De0BzFfzVSB') },
  { slug: 'aretes-tortuga', nombre: 'Aretes Tortuga', cat: 'aretes', detalle: 'Tortugas grandes en dorado, en su tarjeta Valmer.', fotos: [f('aretes-tortuga', 'Aretes grandes de tortuga dorada en una tarjeta con el logo de Valmer')], ig: ig('p/Dem1Yl5TSaG') },
  { slug: 'topos-conchas-estrellas', nombre: 'Topos del Mar', cat: 'aretes', detalle: 'Conchas y estrellas de mar en dorado, cada par en su tarjeta.', frase: 'Detalles en cada pedido.', fotos: [f('topos-conchas-estrellas', 'Tres pares de topos dorados de concha, abanico y estrella de mar en tarjetas Valmer')], ig: ig('reel/DcliW4cTP16') },
  // Pulseras y anillos
  { slug: 'brazaletes-dorados', nombre: 'Brazaletes Dorados', cat: 'pulseras-y-anillos', nuevo: true, detalle: 'Dos brazaletes rígidos para llevar juntos.', fotos: [f('brazaletes-dorados', 'Dos brazaletes rígidos dorados sobre satín negro')], ig: ig('p/DgaZ6CATQgS') },
  { slug: 'brazalete-trebol', nombre: 'Brazalete Trébol', cat: 'pulseras-y-anillos', detalle: 'Rígido, con brillantes. En blanco o en negro.', frase: '¿Team Blanco o Team Negro?', variantes: ['Blanco', 'Negro'], fotos: [f('brazalete-trebol', 'Brazalete dorado con trébol blanco y brillantes en la muñeca')], ig: ig('reel/Dew2uRWTiqK') },
  { slug: 'pulsera-tenis', nombre: 'Pulsera de Brillantes', cat: 'pulseras-y-anillos', detalle: 'Una fila de brillantes en montura dorada.', frase: 'De cerca se ve aún más linda.', fotos: [f('pulsera-tenis', 'Pulsera dorada de brillantes en la muñeca sobre satín café')], ig: ig('reel/DcW8nrCzNZF') },
  { slug: 'pulsera-trebol', nombre: 'Pulsera Trébol', cat: 'pulseras-y-anillos', detalle: 'Cadena fina con tréboles.', fotos: [f('pulsera-trebol', 'Pulsera dorada de cadena fina con tréboles en la muñeca')], ig: ig('p/DeFGnWrz9D0') },
  { slug: 'anillo-concha-estrella', nombre: 'Anillo Concha y Estrella', cat: 'pulseras-y-anillos', detalle: 'Anillo abierto con una concha y una estrella de mar.', frase: 'Un pedacito de mar en tus manos.', fotos: [f('anillo-concha-estrella', 'Anillo abierto dorado con concha y estrella de mar en una caja de regalo')], ig: ig('p/De5IwMkTTos') },
];
// ── Catálogo desde el panel de Webkom ─────────────────────────────────────────
// Si hay dirección del panel (variable PANEL_API o site.panelApi), el sitio toma los productos de ahí al construirse.
// Si no la hay, usa la lista de arriba. Si la hay pero el panel no responde, la construcción falla a propósito:
// así nunca se publica un catálogo viejo por error (el sitio que ya está en línea sigue igual).
type FotoPanel = { src: string; sm: string; alt: string };
type ProductoPanel = {
  slug: string; nombre: string; cat: string; detalle: string; frase: string | null; etiqueta: string | null;
  variantes: string[] | null; precio: string | null; ig: string | null; nuevo: boolean; agotado: boolean; fotos: FotoPanel[];
};
type CatalogoPanel = { categorias: { slug: string; nombre: string; intro: string; portada: string }[]; productos: ProductoPanel[] };

const panelApi = (process.env.PANEL_API ?? site.panelApi ?? '').trim();

async function leerPanel(url: string): Promise<{ categorias: Categoria[]; productos: Producto[] }> {
  let ultimo: unknown;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await fetch(url, { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error(`respondió ${r.status}`);
      const d = (await r.json()) as CatalogoPanel;
      if (!Array.isArray(d.productos) || !Array.isArray(d.categorias)) throw new Error('respuesta sin catálogo');
      return {
        categorias: d.categorias.map((c) => ({ slug: c.slug, nombre: c.nombre, intro: c.intro || `${c.nombre} de ${site.name}.`, portada: c.portada })),
        productos: d.productos.map((p) => ({
          slug: p.slug, nombre: p.nombre, cat: p.cat, detalle: p.detalle,
          frase: p.frase ?? undefined, etiqueta: p.etiqueta ?? undefined, variantes: p.variantes ?? undefined,
          precio: p.precio ?? undefined, ig: p.ig ?? undefined, nuevo: p.nuevo, agotado: p.agotado,
          fotos: p.fotos.map((f) => ({ src: f.src, alt: f.alt })),
        })),
      };
    } catch (e) {
      ultimo = e;
      await new Promise((ok) => setTimeout(ok, 1500 * intento));
    }
  }
  throw new Error(`No se pudo leer el catálogo del panel (${url}): ${ultimo instanceof Error ? ultimo.message : ultimo}`);
}

const catalogo = panelApi ? await leerPanel(panelApi) : { categorias: categoriasLocales, productos: productosLocales };
if (panelApi) console.log(`[catálogo] ${catalogo.productos.length} productos desde el panel`);
export const categorias: Categoria[] = catalogo.categorias;
export const productos: Producto[] = catalogo.productos;

// Las fotos del panel llegan como dirección completa (con su versión pequeña "-sm"); las locales, como nombre de archivo.
const esUrl = (s: string) => /^https?:\/\//.test(s);
export const img = (name: string) => (esUrl(name) ? name : `/productos/${name}.webp`);
export const imgSm = (name: string) => (esUrl(name) ? name.replace(/(\.\w+)$/, '-sm$1') : `/productos/${name}-sm.webp`);
export const catDe = (s: CatSlug) => categorias.find((c) => c.slug === s) ?? { slug: s, nombre: 'Otros', intro: '', portada: '' };
export const urlDe = (p: Producto) => `/colecciones/${p.cat}/${p.slug}/`;
export const porSlug = (s: string) => productos.find((p) => p.slug === s);
/** Toma los productos pedidos que existan y completa con otros hasta llegar a n (sin repetir). */
export function elegir(slugs: string[], n: number, filtro: (p: Producto) => boolean = () => true): Producto[] {
  const pedidos = slugs.map(porSlug).filter((p): p is Producto => !!p && filtro(p));
  const resto = productos.filter((p) => !pedidos.includes(p) && filtro(p));
  const extra = productos.filter((p) => !pedidos.includes(p) && !resto.includes(p));
  return [...pedidos, ...resto, ...extra].slice(0, n);
}
