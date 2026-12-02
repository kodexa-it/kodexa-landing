/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Redirect heredado de kodexa.ar. Todas las demás URLs públicas se conservan sin cambios.
  async redirects() {
    return [
      { source: "/proyectos/nexo", destination: "/productos/elio", permanent: true },
      // Nexo pasó a llamarse Elio: las URLs viejas redirigen a la nueva.
      { source: "/productos/nexo", destination: "/productos/elio", permanent: true },
      { source: "/en/products/nexo", destination: "/en/products/elio", permanent: true },
      { source: "/en/projects/nexo", destination: "/en/products/elio", permanent: true },
    ]
  },
}

export default nextConfig
