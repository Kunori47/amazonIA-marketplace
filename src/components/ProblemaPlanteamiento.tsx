export function ProblemaPlanteamiento() {
  return (
    <section id="problema" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-orange-100 text-orange-800 px-4 py-1 rounded-full mb-4">
            El Desafío
          </span>
          <h2 className="text-gray-900 mb-4">
            Problemática del Comercio Amazónico
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Las comunidades amazónicas enfrentan barreras significativas para comercializar sus productos
          </p>
        </div>

        {/* Problem Statement */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 md:p-12 mb-12 border-2 border-orange-200">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-gray-900 mb-3">
                El Problema Principal
              </h3>
              <p className="text-gray-700">
                Los artesanos y productores amazónicos poseen conocimientos ancestrales y crean productos 
                de extraordinaria calidad, pero carecen de acceso directo a mercados globales. Los 
                intermediarios tradicionales capturan la mayor parte del valor, dejando a las comunidades 
                con ingresos mínimos que no reflejan el verdadero valor de su trabajo.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <svg className="w-7 h-7 text-orange-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <p className="text-gray-900 mb-2">Cadenas de Intermediarios</p>
              <p className="text-sm text-gray-600">
                Los productos pasan por múltiples intermediarios antes de llegar al consumidor final, 
                reduciendo drásticamente las ganancias de los productores.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <svg className="w-7 h-7 text-orange-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-900 mb-2">Acceso Limitado</p>
              <p className="text-sm text-gray-600">
                La ubicación remota y la falta de infraestructura digital impiden que las comunidades 
                lleguen directamente a consumidores conscientes en todo el mundo.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <svg className="w-7 h-7 text-orange-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-900 mb-2">Precios Injustos</p>
              <p className="text-sm text-gray-600">
                Sin transparencia en la cadena de suministro, los productores reciben una fracción 
                mínima del precio final de venta.
              </p>
            </div>
          </div>
        </div>

        {/* Justification */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-gray-900 mb-6">
              Consecuencias del Modelo Tradicional
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-gray-700">
                    <strong>Pobreza persistente:</strong> Las comunidades no pueden generar ingresos 
                    sostenibles de sus conocimientos y habilidades
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-gray-700">
                    <strong>Pérdida cultural:</strong> Sin incentivos económicos, las técnicas ancestrales 
                    desaparecen con las nuevas generaciones
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-gray-700">
                    <strong>Degradación ambiental:</strong> Sin alternativas económicas, aumenta la presión 
                    sobre recursos naturales mediante actividades extractivas
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 mb-6">
              Nuestra Solución: AmazonIA
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-gray-700">
                    <strong>Conexión directa:</strong> Plataforma digital que elimina intermediarios y 
                    conecta productores con consumidores globales
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-gray-700">
                    <strong>Precios justos:</strong> 85% del precio va directamente a los productores, 
                    garantizando ingresos dignos
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="text-gray-700">
                    <strong>Preservación cultural:</strong> Valoramos y promovemos las técnicas ancestrales, 
                    generando orgullo e incentivos para su continuidad
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
