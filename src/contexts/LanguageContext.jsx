import { createContext, useContext, useState, useEffect } from 'react'

// Create context with default value to prevent the error
const LanguageContext = createContext({
  language: 'en',
  switchLanguage: () => {},
  t: (key) => key
})

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Initialize document attributes on mount
    document.documentElement.setAttribute('lang', language)
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr')
    setIsInitialized(true)
  }, [])

  const switchLanguage = (lang) => {
    setLanguage(lang)
    // Update document direction and language attributes
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
  }

  const t = (key) => {
    return translations[language]?.[key] || key
  }

  // Provide context value even before initialization to prevent errors
  const contextValue = {
    language,
    switchLanguage,
    t,
    isInitialized
  }

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  )
}

const translations = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Our Services',
    'nav.jobs': 'Jobs & Careers',
    'nav.contact': 'Contact Us',
    
    // Hero Section
    'hero.title': 'Right People. Right Projects. Right Outcomes.',
    'hero.subtitle': 'Staffing • Manpower • Facilities • Payroll • IT • Project Management',
    'hero.cta.expert': 'Talk to an Expert',
    'hero.cta.explore': 'Explore Services',
    'hero.stats.experience': 'Years Experience',
    'hero.stats.coverage': 'Coverage',
    'hero.stats.support': 'Support',
    
    // Services
    'services.staffing.title': 'Staffing Solutions',
    'services.staffing.desc': 'Qualified talents for various industries and specialized roles with comprehensive recruitment services.',
    
    'services.manpower.title': 'Manpower Supply',
    'services.manpower.desc': 'Comprehensive workforce solutions for construction, oil & gas, and industrial sectors.',
    
    'services.facilities.title': 'Facilities Management',
    'services.facilities.desc': 'Complete facilities management services for operational excellence and efficiency.',
    
    'services.payroll.title': 'Payroll Management',
    'services.payroll.desc': 'Comprehensive payroll services including compliance, reporting, and workforce management.',
    
    'services.it.title': 'IT Services',
    'services.it.desc': 'Professional IT services and infrastructure management solutions for modern businesses.',
    
    'services.project.title': 'Project Management',
    'services.project.desc': 'End-to-end project management and consulting services for successful implementation.',
    
    'services.skill.title': 'Skill Development',
    'services.skill.desc': 'Comprehensive training programs and skill enhancement services for professional growth.',
    
    // Footer
    'footer.location1': 'Al Jubail, KSA',
    'footer.location2': 'Al Jubail, KSA',
    'footer.email': 'info@right-ways.com',
    'footer.phone1': '+966 57 0437',
    'footer.phone2': '+966 57 092 14 37',
    'footer.copyright': '© 2025 Right Ways. All rights reserved.',
  },
  
  ar: {
    // Header
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.jobs': 'الوظائف والمهن',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
    'hero.title': 'الأشخاص المناسبون. المشاريع الصحيحة. النتائج المضمونة.',
    'hero.subtitle': 'التوظيف • القوى العاملة • المرافق • كشوف المرتبات • تقنية المعلومات • إدارة المشاريع',
    'hero.cta.expert': 'تحدث إلى خبير',
    'hero.cta.explore': 'استكشف الخدمات',
    'hero.stats.experience': 'سنة خبرة',
    'hero.stats.coverage': 'تغطية الخليج',
    'hero.stats.support': 'دعم متواصل',
    
    // Services
    'services.staffing.title': 'حلول التوظيف',
    'services.staffing.desc': 'مواهب مؤهلة لمختلف الصناعات والأدوار المتخصصة مع خدمات توظيف شاملة.',
    
    'services.manpower.title': 'توريد القوى العاملة',
    'services.manpower.desc': 'حلول شاملة للقوى العاملة لقطاعات البناء والنفط والغاز والصناعة.',
    
    'services.facilities.title': 'إدارة المرافق',
    'services.facilities.desc': 'خدمات إدارة مرافق كاملة لتحقيق التميز التشغيلي والكفاءة.',
    
    'services.payroll.title': 'إدارة كشوف المرتبات',
    'services.payroll.desc': 'خدمات شاملة لكشوف المرتبات تشمل الامتثال والتقارير وإدارة القوى العاملة.',
    
    'services.it.title': 'خدمات تقنية المعلومات',
    'services.it.desc': 'خدمات تقنية معلومات مهنية وحلول إدارة البنية التحتية للشركات الحديثة.',
    
    'services.project.title': 'إدارة المشاريع',
    'services.project.desc': 'خدمات شاملة لإدارة المشاريع والاستشارات للتنفيذ الناجح.',
    
    'services.skill.title': 'تطوير المهارات',
    'services.skill.desc': 'برامج تدريبية شاملة وخدمات تطوير المهارات للنمو المهني.',
    
    // Footer
    'footer.location1': 'الجبيل، المملكة العربية السعودية',
    'footer.location2': 'الجبيل، المملكة العربية السعودية',
    'footer.email': 'info@right-ways.com',
    'footer.phone1': '+966 57 0437',
    'footer.phone2': '+966 57 092 14 37',
    'footer.copyright': '© 2025 الطرق الصحيحة. جميع الحقوق محفوظة.',
  }
}