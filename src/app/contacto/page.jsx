import { Mail, Phone, MessageCircle, MapPin, Clock } from "lucide-react"

export default function Contacto() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4 text-gray-400">
        <div className="flex items-center space-x-2">
          <a href="#" className="hover:text-white">
            Home
          </a>
          <span>/</span>
          <span className="text-white">Contacto</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-6">Contacto</h1>
          <p className="text-gray-400 text-center mb-12">
            Estamos aquí para ayudarte. Contáctanos a través de cualquiera de los siguientes medios y te responderemos
            lo antes posible.
          </p>

          <div className="bg-[#111] rounded-lg p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-[#1a1a1a] p-3 rounded-lg mr-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Teléfono</h3>
                    <p className="text-gray-400">+57 333 4307190</p>
                    <p className="text-gray-400">Lun-Vie: 9:00 - 18:00</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#1a1a1a] p-3 rounded-lg mr-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Correo Electrónico</h3>
                    <p className="text-gray-400">applehouse707@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#1a1a1a] p-3 rounded-lg mr-4">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">WhatsApp</h3>
                    <p className="text-gray-400">+57 333 4307190</p>
                    <p className="text-gray-400">Disponible 24/7</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-[#1a1a1a] p-3 rounded-lg mr-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Dirección</h3>
                    <p className="text-gray-400">Carrera 44 # 21 - 36 El buque</p>
                    <p className="text-gray-400">Villavicencio, Meta, Colombia</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#1a1a1a] p-3 rounded-lg mr-4">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Horario de Atención</h3>
                    <p className="text-gray-400">Lunes a Viernes: 9:00 - 18:00</p>
                    <p className="text-gray-400">Sábados: 10:00 - 14:00</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#1a1a1a] p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Respuesta Rápida</h3>
                    <p className="text-gray-400">Respondemos en menos de 24 horas</p>
                    <p className="text-gray-400">Soporte prioritario para clientes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d281.87163466774786!2d-73.64316288963175!3d4.139322897301789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3e2e07c96c393b%3A0x177f6725e52aa4ac!2sCra.%2044%20%2321-36%2C%20Villavicencio%2C%20Meta!5e0!3m2!1ses-419!2sco!4v1743091069152!5m2!1ses-419!2sco" height="400" style={{ border: 0, width: '100%' }} className="mt-4" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
      </main>
    </div>
  )
}

