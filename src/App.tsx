import fondoMbs from "./assets/fondo-mbs.jpg";

export function Menu() {
  const items = ["Home", "Projects", "Services", "About", "Contact"];

  return (
    <header className="fixed inset-x-0 top-4 z-30 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div>
          <h2 className="text-[10px] text-white drop-shadow">Portafolio personal</h2>
        </div>

        <nav aria-label="Principal">
          <ul className="flex flex-wrap items-center justify-center gap-2 rounded-3xl border border-white/25 bg-white/15 px-6 py-2 shadow-sm backdrop-blur-xl backdrop-saturate-150">
            {items.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="block rounded-2xl border border-white/10 px-4 py-1 text-sm text-white transition hover:bg-white/70 hover:text-slate-900"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 font-bold text-white backdrop-blur-xl backdrop-saturate-150"
          >
            +
          </button>
        </div>
      </div>
    </header>
  );
}

export function Primer_Bloque() {
  return (
    <section className="relative isolate z-0 flex min-h-screen w-full items-center justify-center overflow-hidden text-white">
      {/* Capa -1: Imagen de fondo a pantalla completa */}
      <img
        src={fondoMbs}
        alt="Fondo del portafolio"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
      />

      {/* Capa 0 (implícita): Oscurecido suave para contraste */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-black/35"
      />

      <div className="relative z-10 max-w-3xl px-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Hola, soy Tania
        </h1>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="relative isolate min-h-screen">
      <Menu />
      <main>
        <Primer_Bloque />
      </main>
    </div>
  );
}