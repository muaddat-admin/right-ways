import { useLanguage } from '../contexts/LanguageContext'
import { useState } from 'react'

function TestimonialsSection() {
  const { language } = useLanguage()
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      text: language === 'ar' 
        ? 'هؤلاء الأشخاص هم الأفضل في خدمات الشحن. إنهم يقومون بعمل رائع ونوصي بهم بشدة.'
        : 'These guys are the best in Freight services. They do a fantastic job and are highly recommendable.',
      author: 'Amanda Lee',
      position: language === 'ar' ? 'المدير التنفيذي والمؤسس - CRIX' : 'CEO & FOUNDER CRIX',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80'
    },
    {
      text: language === 'ar'
        ? 'احتجنا إلى حل للتوسع العالمي واقترحت Right Ways عدداً من الحلول التي لم نفكر فيها من قبل.'
        : 'We needed solution for our global expansion and Right Ways proposed a number of solutions which we never even thought of.',
      author: 'Adam Cheise', 
      position: language === 'ar' ? 'رئيس المبيعات - إنتل' : 'HEAD OF SALES - INTEL',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    },
    {
      text: language === 'ar'
        ? 'خدمة عملاء ممتازة ودعم فني على مدار الساعة. فريقهم محترف جداً ومتجاوب.'
        : 'Outstanding customer service and 24/7 technical support. Their team is very professional and responsive.',
      author: 'Sarah Johnson',
      position: language === 'ar' ? 'مدير العمليات - شل' : 'OPERATIONS MANAGER - SHELL',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className={`py-8 bg-gradient-to-br from-blue-800 via-indigo-900 to-blue-900 relative overflow-hidden ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-cyan-400/30 to-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-r from-indigo-400/30 to-purple-500/30 rounded-full blur-2xl animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-gradient-to-r from-blue-300/20 to-cyan-300/20 rounded-full blur-xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {language === 'ar' ? 'ماذا يقول الناس؟' : 'What people say?'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
            {/* Quote Icon */}
            <div className="flex justify-center mb-4">
              <svg className="w-10 h-10 text-cyan-300 opacity-60" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>

            {/* Testimonial Content */}
            <div className="text-center mb-12">
              <p className="text-xl lg:text-2xl text-white leading-relaxed mb-8 font-light italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              
              {/* Author Info */}
              <div className="flex items-center justify-center space-x-4">
                <img 
                  src={testimonials[currentTestimonial].avatar} 
                  alt={testimonials[currentTestimonial].author}
                  className="w-16 h-16 rounded-full border-4 border-white/20 shadow-lg"
                />
                <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                  <div className="text-lg font-bold text-white">
                    {testimonials[currentTestimonial].author}
                  </div>
                  <div className="text-sm text-cyan-200 uppercase tracking-wider font-medium">
                    {testimonials[currentTestimonial].position}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center space-x-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 border border-white/20"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial 
                        ? 'bg-cyan-400 scale-125' 
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 border border-white/20"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-2xl font-bold text-white mb-2">100%</div>
            <div className="text-cyan-200">
              {language === 'ar' ? 'رضا العملاء' : 'Client Satisfaction'}
            </div>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-2xl font-bold text-white mb-2">24/7</div>
            <div className="text-cyan-200">
              {language === 'ar' ? 'دعم متواصل' : 'Support Available'}
            </div>
          </div>

          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="text-2xl font-bold text-white mb-2">1M+</div>
            <div className="text-cyan-200">
              {language === 'ar' ? 'حياة مهنية متأثرة' : 'Careers Influenced'}
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-32 right-32 w-4 h-4 bg-cyan-400 rounded-full opacity-40 animate-bounce shadow-lg"></div>
      <div className="absolute bottom-40 left-40 w-6 h-6 bg-blue-300 rounded-full opacity-30 animate-pulse shadow-lg"></div>
      <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-indigo-300 rounded-full opacity-35 animate-ping shadow-lg"></div>
    </section>
  )
}

export default TestimonialsSection