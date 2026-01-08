export function MisionVision() {
  return (
    <section id="mision-vision" className="relative py-20 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full mb-4 shadow-lg">
            Nuestra Esencia
          </span>
          <h2 className="text-gray-900 mb-4">
            Misión y Visión
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprometidos con la preservación y el conocimiento de la Amazonía
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Misión Card */}
          <div 
            className="group relative bg-white/40 backdrop-blur-xl rounded-3xl p-8 border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            style={{
              boxShadow: '0 8px 32px 0 rgba(16, 185, 129, 0.15)',
            }}
          >
            {/* Glass effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-white/30 rounded-3xl" />
            
            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Misión
              </h3>
              
              <p className="text-gray-700 leading-relaxed text-center mb-4">
                Crear una plataforma de comercio electrónico que empodere a las comunidades amazónicas, 
                permitiéndoles comercializar sus productos artesanales y naturales de manera directa, 
                justa y sostenible con mercados globales.
              </p>

              <p className="text-gray-600 leading-relaxed text-center text-sm">
                Facilitamos el acceso a mercados internacionales para artesanos y productores de la Amazonía, 
                garantizando precios justos, preservando técnicas ancestrales y promoviendo la conservación 
                del bosque tropical mediante un modelo de comercio responsable.
              </p>

              {/* Decorative element */}
              <div className="mt-6 flex justify-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full" />
              </div>
            </div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </div>
          </div>

          {/* Visión Card */}
          <div 
            className="group relative bg-white/40 backdrop-blur-xl rounded-3xl p-8 border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            style={{
              boxShadow: '0 8px 32px 0 rgba(20, 184, 166, 0.15)',
            }}
          >
            {/* Glass effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-white/30 rounded-3xl" />
            
            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Visión
              </h3>
              
              <p className="text-gray-700 leading-relaxed text-center mb-4">
                Ser la plataforma líder de comercio justo que conecte la riqueza natural y cultural 
                de la Amazonía con consumidores conscientes de todo el mundo, impulsando el desarrollo 
                sostenible y la preservación del bosque tropical.
              </p>

              <p className="text-gray-600 leading-relaxed text-center text-sm">
                Aspiramos a que cada comunidad amazónica tenga las herramientas digitales para 
                comercializar sus productos, mientras educamos a los consumidores sobre la importancia 
                de apoyar el comercio ético y la conservación ambiental.
              </p>

              {/* Decorative element */}
              <div className="mt-6 flex justify-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full" />
                <div className="h-1 w-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
              </div>
            </div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            </div>
          </div>
        </div>

        {/* Additional Values Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-white/30 backdrop-blur-lg rounded-2xl p-8 border border-white/40 shadow-lg">
            <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Nuestros Valores</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h5 className="font-semibold text-gray-900 mb-2">Transparencia</h5>
                <p className="text-sm text-gray-600">Datos abiertos y accesibles para todos</p>
              </div>

              <div className="text-center">
                <div className="bg-teal-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h5 className="font-semibold text-gray-900 mb-2">Colaboración</h5>
                <p className="text-sm text-gray-600">Trabajo conjunto entre países y comunidades</p>
              </div>

              <div className="text-center">
                <div className="bg-cyan-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h5 className="font-semibold text-gray-900 mb-2">Sostenibilidad</h5>
                <p className="text-sm text-gray-600">Conservación para las futuras generaciones</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}