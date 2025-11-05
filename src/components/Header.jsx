import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // Add error boundary for the language context
  let languageContext
  try {
    languageContext = useLanguage()
  } catch (error) {
    console.error('Language context error:', error)
    // Fallback values if context is not available
    languageContext = {
      language: 'en',
      switchLanguage: () => {},
      t: (key) => key
    }
  }
  
  const { language, switchLanguage, t } = languageContext

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleLanguageChange = (lang) => {
    switchLanguage(lang)
  }

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ]

  const currentLang = languages.find(lang => lang.code === language)

  return (
    <header className="bg-gradient-to-r from-blue-800 via-indigo-800 to-blue-900 text-white relative overflow-hidden shadow-2xl">
      {/* Modern animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full blur-lg animate-bounce delay-1000"></div>
        <div className="absolute bottom-10 left-1/3 w-20 h-20 bg-gradient-to-r from-indigo-300 to-blue-400 rounded-full blur-md animate-ping delay-500"></div>
      </div>
      
      <nav className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className={`flex items-center ${language === 'ar' ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 rounded-xl flex items-center justify-center transform rotate-12 shadow-lg hover:rotate-0 transition-transform duration-300">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                RIGHT WAYS
              </h1>
              <div className="text-xs text-blue-200 font-light tracking-wider">RIGHTWAYS</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {['nav.home', 'nav.about', 'nav.services', 'nav.jobs', 'nav.contact'].map((key, index) => (
              <a 
                key={index}
                href={`#${key.split('.')[1]}`} 
                className="relative group hover:text-cyan-300 transition-all duration-300 font-medium text-lg px-3 py-2 rounded-lg hover:bg-white/10 backdrop-blur-sm"
              >
                {t(key)}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Language Selector and Mobile menu */}
          <div className="flex items-center space-x-4">
            {/* Simple Language Selector */}
            <div className="hidden md:flex items-center space-x-2 text-white">
              <button
                onClick={() => handleLanguageChange('en')}
                className={`font-medium transition-all duration-300 hover:text-cyan-300 ${
                  language === 'en' ? 'text-cyan-300' : 'text-white/80'
                }`}
              >
                English
              </button>
              <span className="text-white/60">|</span>
              <button
                onClick={() => handleLanguageChange('ar')}
                className={`font-medium transition-all duration-300 hover:text-cyan-300 ${
                  language === 'ar' ? 'text-cyan-300' : 'text-white/80'
                }`}
              >
                العربية
              </button>
            </div>
            
            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMenu}
                className="text-white hover:text-cyan-300 focus:outline-none p-3 rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/10 backdrop-blur-md rounded-2xl mt-4 border border-white/20">
              {['nav.home', 'nav.about', 'nav.services', 'nav.jobs', 'nav.contact'].map((key, index) => (
                <a 
                  key={index}
                  href={`#${key.split('.')[1]}`} 
                  className="text-white hover:text-cyan-300 hover:bg-white/10 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200"
                >
                  {t(key)}
                </a>
              ))}
              
              {/* Mobile Language Selector */}
              <div className="pt-4 border-t border-white/20">
                <div className="px-4 py-2 text-sm text-blue-200 font-medium">Language / اللغة</div>
                <div className="flex space-x-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                        language === lang.code 
                          ? 'bg-white/20 text-white' 
                          : 'bg-white/10 text-blue-200 hover:bg-white/15'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span className="text-sm font-medium">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header