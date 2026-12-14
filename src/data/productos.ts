// Piezas y fotos tomadas del Instagram de Valmer (@valmer_sm), dic 2026.
// Los nombres salen de sus publicaciones cuando los dan; los demás son descriptivos, para que Valmer los ajuste.
// Sin precios: Valmer los da por chat. Material: solo se indica cuando ella lo dijo.
export type Categoria = 'Collares' | 'Aretes' | 'Pulseras' | 'Sets';
export type Producto = {
  slug: string; nombre: string; categoria: Categoria; detalle: string; frase?: string;
  foto: string; fotoAlt: string; ig: string; etiquetas?: string[]; precio?: string; agotado?: boolean;
};
const ig = (p: string) => `https://www.instagram.com/valmer_sm/${p}/`;
export const productos: Producto[] = [
  { slug: 'cadena-corazon', nombre: 'Cadena Corazón', categoria: 'Collares', detalle: 'Corazón calado en dorado, cadena fina.', frase: 'Envíale este video sin decir nada y deja que haga el resto.', foto: '/productos/cadena-corazon.webp', fotoAlt: 'Cadena dorada con dije de corazón calado puesta sobre una blusa azul', ig: ig('reel/DgYnRWnTaMF'), etiquetas: ['Nueva colección', 'Unidades limitadas'] },
  { slug: 'collar-noir', nombre: 'Collar Noir', categoria: 'Collares', detalle: 'Trébol negro con brillantes, en acero.', frase: 'Un accesorio que habla por sí solo.', foto: '/productos/collar-noir.webp', fotoAlt: 'Collar con dije de trébol negro puesto sobre una blusa azul', ig: ig('reel/Dgp49v9Tc6M'), etiquetas: ['Nuevo'] },
  { slug: 'collar-corazon-cristal', nombre: 'Collar Corazón de Cristal', categoria: 'Collares', detalle: 'Dije de cristal en forma de corazón, cadena de bolitas.', foto: '/productos/collar-corazon-cristal.webp', fotoAlt: 'Collar dorado con dije de cristal en forma de corazón sobre tela vino', ig: ig('p/Dg01UcsT9zc'), etiquetas: ['Nuevo'] },
  { slug: 'topos-trebol', nombre: 'Topos Trébol', categoria: 'Aretes', detalle: 'Trébol de brillantes que cae.', frase: 'Ese detalle que transforma cualquier look de noche en segundos.', foto: '/productos/topos-trebol.webp', fotoAlt: 'Arete de trébol con brillantes puesto en la oreja', ig: ig('reel/DgdlvXVTjYT'), etiquetas: ['Nuevo'] },
  { slug: 'brazalete-trebol', nombre: 'Brazalete Trébol', categoria: 'Pulseras', detalle: 'Rígido, con brillantes. En blanco o en negro.', frase: '¿Team Blanco o Team Negro?', foto: '/productos/brazalete-trebol.webp', fotoAlt: 'Brazalete dorado con trébol blanco y brillantes en la muñeca', ig: ig('reel/Dew2uRWTiqK') },
  { slug: 'set-tortuga', nombre: 'Set Tortuga', categoria: 'Sets', detalle: 'Collar y topos de tortuga en dorado.', foto: '/productos/set-tortuga.webp', fotoAlt: 'Collar y topos dorados en forma de tortuga sobre un plato blanco', ig: ig('p/DgD7WiQTI0m') },
  { slug: 'brazaletes-dorados', nombre: 'Brazaletes Dorados', categoria: 'Pulseras', detalle: 'Dos brazaletes rígidos para llevar juntos.', foto: '/productos/brazaletes-dorados.webp', fotoAlt: 'Dos brazaletes rígidos dorados sobre satín negro', ig: ig('p/DgaZ6CATQgS') },
  { slug: 'collar-delfin', nombre: 'Collar Delfín', categoria: 'Collares', detalle: 'Delfín dorado en cadena de bolitas.', foto: '/productos/collar-delfin.webp', fotoAlt: 'Collar con dije de delfín dorado sobre la palma de una mano', ig: ig('p/Dfp4vubTKXF') },
  { slug: 'argollas-colores', nombre: 'Argollas de Colores', categoria: 'Aretes', detalle: 'Argollas doradas con piedras de colores.', foto: '/productos/argollas-colores.webp', fotoAlt: 'Par de argollas doradas con piedras rectangulares de colores', ig: ig('p/De0BzFfzVSB') },
  { slug: 'aretes-tortuga', nombre: 'Aretes Tortuga', categoria: 'Aretes', detalle: 'Tortugas grandes en dorado, en su tarjeta Valmer.', foto: '/productos/aretes-tortuga.webp', fotoAlt: 'Aretes grandes de tortuga dorada en una tarjeta con el logo de Valmer', ig: ig('p/Dem1Yl5TSaG') },
  { slug: 'collar-perlas', nombre: 'Collar de Perlas y Piedras', categoria: 'Collares', detalle: 'Perlas, piedras de colores y cierre de argolla.', foto: '/productos/collar-perlas.webp', fotoAlt: 'Collar de perlas con piedras de colores y cierre dorado sobre una camiseta blanca', ig: ig('p/De7h5rqTmhP') },
  { slug: 'pulsera-trebol', nombre: 'Pulsera Trébol', categoria: 'Pulseras', detalle: 'Cadena fina con tréboles.', foto: '/productos/pulsera-trebol.webp', fotoAlt: 'Pulsera dorada de cadena fina con tréboles en la muñeca', ig: ig('p/DeFGnWrz9D0') },
  { slug: 'topos-concha-estrella', nombre: 'Topos Concha y Estrella', categoria: 'Aretes', detalle: 'Una concha y una estrella de mar.', foto: '/productos/topos-concha-estrella.webp', fotoAlt: 'Topos dorados de concha y estrella de mar en una caja de regalo', ig: ig('p/De5IwMkTTos') },
  { slug: 'pulsera-trebol-negro', nombre: 'Pulsera y Anillo Trébol Negro', categoria: 'Pulseras', detalle: 'Para combinar con tus brazaletes.', foto: '/productos/pulsera-trebol-negro.webp', fotoAlt: 'Mano con pulsera y anillo de trébol negro sobre un libro abierto', ig: ig('p/De9wbtmTWp-') },
];
export const categorias: Categoria[] = ['Collares', 'Aretes', 'Pulseras', 'Sets'];
export const portadaCategoria: Record<Categoria, string> = {
  Collares: '/productos/collar-noir.webp', Aretes: '/productos/argollas-colores.webp',
  Pulseras: '/productos/brazalete-trebol.webp', Sets: '/productos/set-tortuga.webp',
};
