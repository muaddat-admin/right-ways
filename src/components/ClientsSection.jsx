import { useLanguage } from '../contexts/LanguageContext'

function ClientsSection() {
  const { language } = useLanguage()

  const clientLogos = [
    { name: 'Qatar', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Flag_of_Qatar.svg/255px-Flag_of_Qatar.svg.png' },
    { name: 'Aramco', logo: 'https://logos-world.net/wp-content/uploads/2022/01/Aramco-Logo.png' },
    { name: 'Hyundai', logo: 'https://logos-world.net/wp-content/uploads/2021/03/Hyundai-Logo.png' },
    { name: 'NPCC', logo: 'https://www.npcc.ae/images/logo.png' },
    { name: 'POSCO E&C', logo: 'https://www.poscoenc.com/images/common/logo.png' },
    { name: 'Samsung', logo: 'https://logos-world.net/wp-content/uploads/2020/04/Samsung-Logo.png' },
    { name: 'Ford', logo: 'https://logos-world.net/wp-content/uploads/2020/08/Ford-Logo.png' },
    { name: 'ENOC', logo: 'https://www.enoc.com/images/logo.png' },
    { name: 'Adnoc', logo: 'https://www.adnoc.ae/-/media/adnoc/images/logos/adnoc-logo.png' },
    { name: 'Metcon', logo: 'https://www.metcongroup.com/images/logo.png' },
    { name: 'Parsons', logo: 'https://www.parsons.com/wp-content/uploads/2021/01/parsons-logo.svg' },
    { name: 'McDonalds', logo: 'https://logos-world.net/wp-content/uploads/2020/04/McDonalds-Logo.png' },
    { name: 'SK E&C', logo: 'https://www.skec.co.kr/images/common/logo.png' },
    { name: 'Flow', logo: 'https://flowserve.com/sites/default/files/flowserve-logo.svg' },
    { name: 'Bonatti', logo: 'https://www.bonatti.it/wp-content/themes/bonatti/assets/img/logo-bonatti.svg' },
    { name: 'Chiyoda', logo: 'https://www.chiyodacorp.com/en/ir/library/report/annual/img/logo.png' }
  ]

  return (
        <section className={`py-6 bg-white relative overflow-hidden ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-blue-400/30 to-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-indigo-400/30 to-blue-500/30 rounded-full blur-2xl animate-bounce"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-800 mb-6">
            {language === 'ar' ? 'عملاؤنا' : 'Our Clients'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {language === 'ar' 
              ? 'نفتخر بالعمل مع أفضل الشركات والمؤسسات في المنطقة والعالم'
              : 'We are proud to work with the best companies and organizations in the region and worldwide'
            }
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center">
          {clientLogos.map((client, index) => (
            <div 
              key={index}
              className="group relative bg-white/80 backdrop-blur-sm hover:bg-white p-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 border border-gray-100 hover:border-blue-200"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10 flex items-center justify-center h-16">
                {/* Placeholder for logo - using colored rectangles to simulate logos */}
                <div className={`w-full h-12 rounded-lg flex items-center justify-center text-sm font-bold ${getLogoColor(index)}`}>
                  {client.name}
                </div>
              </div>
              
              {/* Hover indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center bg-white/90 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl border border-blue-100">
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-600 font-medium">
                  {language === 'ar' ? 'مشروع' : 'Projects'}
                </div>
              </div>
              <div className="w-px h-8 bg-blue-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">25+</div>
                <div className="text-sm text-gray-600 font-medium">
                  {language === 'ar' ? 'دولة' : 'Countries'}
                </div>
              </div>
              <div className="w-px h-8 bg-blue-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">37+</div>
                <div className="text-sm text-gray-600 font-medium">
                  {language === 'ar' ? 'سنة خبرة' : 'Years Experience'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-32 right-32 w-3 h-3 bg-blue-400 rounded-full opacity-40 animate-bounce shadow-lg"></div>
      <div className="absolute bottom-40 left-40 w-4 h-4 bg-indigo-400 rounded-full opacity-30 animate-pulse shadow-lg"></div>
    </section>
  )
}

// Helper function to assign colors to logo placeholders
function getLogoColor(index) {
  const colors = [
    'bg-red-100 text-red-600',
    'bg-blue-100 text-blue-600', 
    'bg-green-100 text-green-600',
    'bg-purple-100 text-purple-600',
    'bg-yellow-100 text-yellow-600',
    'bg-indigo-100 text-indigo-600',
    'bg-pink-100 text-pink-600',
    'bg-blue-100 text-blue-600',
    'bg-orange-100 text-orange-600',
    'bg-cyan-100 text-cyan-600',
    'bg-emerald-100 text-emerald-600',
    'bg-violet-100 text-violet-600',
    'bg-rose-100 text-rose-600',
    'bg-sky-100 text-sky-600',
    'bg-lime-100 text-lime-600',
    'bg-amber-100 text-amber-600'
  ]
  return colors[index % colors.length]
}

export default ClientsSection