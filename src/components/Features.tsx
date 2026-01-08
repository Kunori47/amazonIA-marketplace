export function Features() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Catálogo Diverso',
      description: 'Amplia variedad de productos: artesanías textiles, cerámicas, joyería, alimentos orgánicos, medicinas naturales y cosméticos.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Certificación de Origen',
      description: 'Cada producto incluye certificado de autenticidad con información sobre el artesano, técnica utilizada y comunidad de origen.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Pagos Seguros',
      description: 'Sistema de pagos internacional con múltiples opciones: tarjetas de crédito, PayPal, transferencias bancarias.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Trazabilidad Completa',
      description: 'Seguimiento en tiempo real del pedido desde la comunidad amazónica hasta la puerta de tu casa.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-emerald-600 text-white px-4 py-1 rounded-full mb-4">
            Características de la Plataforma
          </span>
          <h2 className="text-gray-900 mb-4">
            Experiencia de Compra Única
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tecnología moderna al servicio del comercio justo y la preservación cultural
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 text-emerald-600">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">Beneficios de comprar en AmazonIA:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Comercio Justo', 'Envío Internacional', 'Productos Únicos', 'Impacto Social', 'Sostenibilidad', 'Calidad Artesanal'].map((tech) => (
              <span 
                key={tech}
                className="bg-white px-6 py-2 rounded-full border-2 border-emerald-200 text-gray-700 hover:border-emerald-400 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}