import { useLanguage } from '../contexts/LanguageContext'
import { useEffect, useState } from 'react'

function AboutSection() {
  const { language, t } = useLanguage()
  const [stats, setStats] = useState({ recruitments: 0, companies: 0, clients: 0, smiles: 0 })

  // Animated counter effect
  useEffect(() => {
    const targets = { recruitments: 100, companies: 50, clients: 80, smiles: 1000 }
    const duration = 2000 // 2 seconds
    const steps = 60
    const stepTime = duration / steps

    const counters = Object.keys(targets).map(key => {
      const target = targets[key]
      const increment = target / steps
      let current = 0

      return setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval()
        }
        setStats(prev => ({ ...prev, [key]: Math.floor(current) }))
      }, stepTime)
    })

    return () => counters.forEach(clearInterval)
  }, [])

  return (
    <section className={`py-8 bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400/30 to-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-indigo-400/30 to-blue-500/30 rounded-full blur-3xl animate-bounce"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-4">
          <h2 className="text-2xl lg:text-3xl font-bold text-blue-800 mb-2">
            {language === 'ar' ? 'من نحن' : 'About Us'}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* About Content */}
        <div className="mb-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm lg:text-base text-gray-700 leading-relaxed mb-4">
              {language === 'ar' 
                ? 'منذ بداياتنا، إلى جانب حلول القوى العاملة الخارجية لعملائنا، أصبحنا الشريك المفضل لاكتساب المواهب بين شركات توريد العمالة الحالية ليس فقط للشركات متعددة الجنسيات والشركات الهندية الرائدة ولكن بمساعدة حلول القوى العاملة الخارجية تمكنا من اختراق الأعمال الدولية أيضاً والظهور بنجاح كعلامة توظيف رائدة محلياً ودولياً.'
                : "Since we came into being, coupled with our overseas manpower solutions to our clients, we became the preferred talent acquisition partner among existing labor supply companies to not only multinationals and leading Indian businesses but with the help of overseas manpower solutions we've managed to crack international businesses as well and successfully emerge as a leading recruitment brand nationally and internationally."
              }
            </p>
            <p className="text-sm lg:text-base text-gray-700 leading-relaxed mb-4">
              {language === 'ar'
                ? 'بالنسبة لشركات الأعمال الهندية المرموقة وكذلك الشركات متعددة الجنسيات، نوظف عبر مجموعة متنوعة من فئات الصناعة بعد أن دعمتنا خدمات إدارة المرافق وخدمات البحرية البحرية. لقد أثرنا على حياة مليون متخصص بهذه الطريقة.'
                : "For renowned Indian business houses as well as multinational businesses, we hire across a variety of industry categories after being backed by our facility management services & offshore marine services. We have influenced the careers of 1 million professionals in this way."
              }
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {language === 'ar'
                ? 'مع أفضل خدمات إدارة المشاريع في المجال، نحن فخورون بعلاقاتنا طويلة المدى في الصناعة. الحقيقة هي أن أكثر من 50٪ من أعمالنا في شكل أعمال متكررة من عملائنا الحاليين. عملاؤنا الحاليون شاهد على العمل عالي الجودة الذي نقوم به.'
                : "With our finest in the business project management services we are proud of our long-lasting relationships in the industry. The fact is that more than 50% of our business is in the form of repeat business from our existing clients. Our current clients are a testimony to the high-quality work we do."
              }
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center group">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-blue-100">
              <div className="text-2xl lg:text-3xl font-bold text-blue-600 mb-2 group-hover:text-blue-700 transition-colors duration-300">
                {stats.recruitments}+
              </div>
              <div className="text-xs lg:text-sm font-semibold text-gray-600 uppercase tracking-wider">
                {language === 'ar' ? 'التوظيف' : 'RECRUITMENTS'}
              </div>
            </div>
          </div>

          <div className="text-center group">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-blue-100">
              <div className="text-5xl lg:text-6xl font-bold text-indigo-600 mb-4 group-hover:text-indigo-700 transition-colors duration-300">
                {stats.companies}+
              </div>
              <div className="text-sm lg:text-base font-semibold text-gray-600 uppercase tracking-wider">
                {language === 'ar' ? 'الشركات' : 'COMPANIES'}
              </div>
            </div>
          </div>

          <div className="text-center group">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-blue-100">
              <div className="text-5xl lg:text-6xl font-bold text-blue-600 mb-4 group-hover:text-blue-700 transition-colors duration-300">
                {stats.clients}+
              </div>
              <div className="text-sm lg:text-base font-semibold text-gray-600 uppercase tracking-wider">
                {language === 'ar' ? 'العملاء' : 'CLIENTS'}
              </div>
            </div>
          </div>

          <div className="text-center group">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-blue-100">
              <div className="text-5xl lg:text-6xl font-bold text-indigo-600 mb-4 group-hover:text-indigo-700 transition-colors duration-300">
                {stats.smiles}+
              </div>
              <div className="text-sm lg:text-base font-semibold text-gray-600 uppercase tracking-wider">
                {language === 'ar' ? 'الابتسامات' : 'SMILES'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection