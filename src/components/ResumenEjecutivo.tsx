import { ImageWithFallback } from './figma/ImageWithFallback';

export function ResumenEjecutivo() {
  return (
    <section id="resumen" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-emerald-100 text-emerald-800 px-4 py-1 rounded-full mb-4">
            Resumen Ejecutivo
          </span>
          <h2 className="text-gray-900 mb-4">
            Conectando la Amazonía con el Mundo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Una plataforma de comercio electrónico que empodera a las comunidades amazónicas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWF6b24lMjBoYW5kaWNyYWZ0c3xlbnwxfHx8fDE3MzY4OTc4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Amazon Handicrafts"
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div className="space-y-6">
            <p className="text-gray-700">
              <strong>AmazonIA</strong> es un marketplace en línea diseñado para conectar a los artesanos 
              y productores de la región amazónica con consumidores de todo el mundo que valoran 
              la autenticidad, la sostenibilidad y el comercio justo.
            </p>

            <p className="text-gray-700">
              Nuestra plataforma permite a las <strong>comunidades indígenas y locales</strong> de Brasil, 
              Perú, Colombia, Ecuador y otros países amazónicos vender directamente sus productos 
              artesanales, alimentos orgánicos, medicinas naturales y artículos únicos elaborados 
              con técnicas ancestrales.
            </p>

            <p className="text-gray-700">
              Cada compra en AmazonIA no solo adquiere un producto de calidad excepcional, sino que 
              también <strong>apoya la preservación cultural</strong> y genera ingresos sostenibles 
              para las familias que dependen del bosque.
            </p>

            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-r-lg">
              <p className="text-emerald-900">
                <strong>Nuestro compromiso:</strong> El 85% del precio de venta va directamente a los 
                productores, asegurando un impacto real en sus comunidades mientras preservamos 
                la selva amazónica y su rica biodiversidad.
              </p>
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
            <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-gray-900 mb-3">
              Comercio Justo
            </h3>
            <p className="text-gray-600">
              Precios justos que benefician directamente a los artesanos y productores, sin intermediarios 
              que reduzcan sus ganancias.
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
            <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-gray-900 mb-3">
              Sostenibilidad
            </h3>
            <p className="text-gray-600">
              Productos elaborados con materiales naturales y técnicas tradicionales que respetan 
              el equilibrio del ecosistema amazónico.
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
            <div className="bg-emerald-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-gray-900 mb-3">
              Autenticidad Garantizada
            </h3>
            <p className="text-gray-600">
              Cada producto es verificado y cuenta con certificado de origen, garantizando su 
              autenticidad y calidad excepcional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}