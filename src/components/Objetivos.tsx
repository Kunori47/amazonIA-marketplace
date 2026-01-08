export function Objetivos() {
  const objetivosEspecificos = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Empoderar Comunidades',
      description: 'Proporcionar herramientas digitales para que artesanos y productores accedan directamente a mercados globales.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Comercio Justo',
      description: 'Garantizar que el 85% del precio de venta llegue directamente a los productores, eliminando intermediarios.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Preservación Cultural',
      description: 'Valorar y promover técnicas artesanales ancestrales, generando incentivos económicos para su continuidad.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: 'Sostenibilidad Ambiental',
      description: 'Fomentar prácticas productivas que respeten el ecosistema amazónico y generen alternativas al extractivismo.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Autenticidad Certificada',
      description: 'Verificar el origen y calidad de cada producto para garantizar autenticidad y confianza del consumidor.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      title: 'Alcance Global',
      description: 'Conectar productos amazónicos con consumidores conscientes y mercados internacionales que valoran la sostenibilidad.',
    },
  ];

  return (
    <section id="objetivos" className="py-20 bg-gradient-to-br from-emerald-900 to-teal-800 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-1 rounded-full mb-4">
            Objetivos del Proyecto
          </span>
          <h2 className="text-white mb-4">
            Transformando Vidas a Través del Comercio Justo
          </h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Un marketplace con propósito que beneficia a las comunidades y preserva la Amazonía
          </p>
        </div>

        {/* Objetivo General */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 mb-12 border-2 border-white/20">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-500 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <span className="inline-block bg-emerald-400/30 text-emerald-100 px-3 py-1 rounded-full mb-3">
                Objetivo General
              </span>
              <h3 className="text-white mb-3">
                Plataforma de Comercio Directo y Sostenible
              </h3>
              <p className="text-emerald-50 text-lg">
                Crear un marketplace digital que conecte directamente a artesanos y productores de la 
                Amazonía con consumidores conscientes de todo el mundo, garantizando precios justos, 
                preservación cultural y sostenibilidad ambiental.
              </p>
            </div>
          </div>
        </div>

        {/* Objetivos Específicos */}
        <div className="mb-12">
          <h3 className="text-white mb-8 text-center">
            Objetivos Específicos
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objetivosEspecificos.map((objetivo, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all hover:-translate-y-1"
              >
                <div className="bg-emerald-400/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-emerald-300">
                  {objetivo.icon}
                </div>
                <h4 className="text-white mb-3">
                  {objetivo.title}
                </h4>
                <p className="text-emerald-100 text-sm">
                  {objetivo.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statement */}
        <div className="bg-gradient-to-r from-teal-600/30 to-emerald-600/30 backdrop-blur-md rounded-2xl p-8 border border-white/20">
          <h4 className="text-white mb-4 text-center">
            Impacto Esperado
          </h4>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-300 mb-2">85%</div>
              <p className="text-emerald-100 text-sm">del precio va directo a productores</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-300 mb-2">100+</div>
              <p className="text-emerald-100 text-sm">comunidades amazónicas beneficiadas</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-300 mb-2">0%</div>
              <p className="text-emerald-100 text-sm">impacto negativo en el ecosistema</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
