import { useLanguage } from '../contexts/LanguageContext'

function HeroSection() {
  const { language, t } = useLanguage()
  
  return (
    <section className="bg-gradient-to-br from-blue-800 via-indigo-900 to-blue-900 min-h-[85vh] relative overflow-hidden">
      {/* Enhanced 3D Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-r from-indigo-400/20 to-blue-500/20 rounded-full blur-2xl animate-bounce"></div>
        <div className="absolute bottom-1/4 left-1/2 w-24 h-24 bg-gradient-to-r from-blue-300/20 to-cyan-400/20 rounded-full blur-xl animate-ping"></div>
        
        {/* Enhanced floating particles */}
        <div className="absolute top-20 left-20 w-3 h-3 bg-cyan-400 rounded-full animate-float shadow-lg"></div>
        <div className="absolute top-40 right-32 w-4 h-4 bg-emerald-400 rounded-full animate-float-delayed shadow-lg"></div>
        <div className="absolute bottom-40 left-1/3 w-2 h-2 bg-blue-300 rounded-full animate-float-slow shadow-lg"></div>
        <div className="absolute top-60 right-1/3 w-3 h-3 bg-blue-400 rounded-full animate-float shadow-lg"></div>
      </div>

      <div className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className={`text-center max-w-4xl mx-auto space-y-8 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            {/* Main Content */}
            <div className="space-y-4">
              <h1 className="text-3xl lg:text-5xl font-bold text-white leading-tight bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent drop-shadow-2xl">
                {t('hero.title')}
              </h1>
              <p className="text-lg lg:text-xl text-blue-100 font-light leading-relaxed max-w-2xl mx-auto">
                {t('hero.subtitle')}
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <button className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-blue-500/25 min-w-[180px]">
                <span className="relative z-10">{t('hero.cta.expert')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button className="group relative border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 backdrop-blur-sm hover:shadow-xl min-w-[180px]">
                <span className="relative z-10">{t('hero.cta.explore')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            {/* Stats Section */}
            <div className="flex items-center justify-center space-x-8 pt-8">
              <div className="text-center group">
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">37+</div>
                <div className="text-xs lg:text-sm text-blue-200 font-medium">{t('hero.stats.experience')}</div>
              </div>
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-blue-400 to-transparent"></div>
              <div className="text-center group">
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">GCC</div>
                <div className="text-xs lg:text-sm text-blue-200 font-medium">{t('hero.stats.coverage')}</div>
              </div>
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-blue-400 to-transparent"></div>
              <div className="text-center group">
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">24/7</div>
                <div className="text-xs lg:text-sm text-blue-200 font-medium">{t('hero.stats.support')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced curved bottom section */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-24 fill-white">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default HeroSection