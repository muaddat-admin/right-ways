import { useLanguage } from '../contexts/LanguageContext'

function ServicesSection() {
  const { language, t } = useLanguage()
  
  const detailedServices = [
    {
      title: language === 'ar' ? 'حلول التوظيف' : 'Staffing Solutions',
      description: language === 'ar' 
        ? 'بالنسبة لأي عمل تجاري للازدهار، تلعب الموارد البشرية دورًا مهمًا. تساعد خدمات القوى العاملة في توظيف المرشحين الموهوبين لمنظمة. من خلال الالتزام بالمعايير نضمن توفر المهارات المختصة من خلال شبكة مكاتبنا وعملياتنا الواسعة.'
        : 'For any business to thrive, human resource plays a significant role. Manpower services help in hiring talented candidates for an organization. Abiding by the criteria we ensure the availability of competent skills through our extensive network offices and operations.',
      details: language === 'ar'
        ? 'متفرعين في استشارات القوى العاملة الخارجية، وتشغيل القوى العاملة الخارجية لدينا بوابة الوظائف الخاصة بنا تسمى "Jobs4Hunt" والتي يتم الاعتراف بها والاشتراك بها على نطاق واسع من قبل عدد هائل من الشركات العاملة في البتروكيماويات والتكرير والطاقة والصلب والتعدين والضيافة والبناء والنفط والغاز واللوجستيات والشحن إلى جانب مجموعة من الصناعات الأخرى.'
        : 'Bifurcating into a overseas manpower consultancy, powering our overseas manpower we have our own job portal called "Jobs4Hunt" which is widely acknowledged and subscribed by a enormous number of companies operating in Petrochemical, Refinery, Power, Steel, Mining, Hospitality, Construction, Oil, Gas, Logistics, Shipping along with a host of other industries.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2088&q=80'
    },
    {
      title: language === 'ar' ? 'تطوير المهارات' : 'Skill Development',
      description: language === 'ar'
        ? 'لدينا فريق من المدربين التقنيين ذوي المعرفة والكفاءة، مدعومين بمجموعة من الموظفين الإداريين في كل مركز تدريب في جميع أنحاء البلاد.'
        : 'We have a team of knowledgeable and proficient technical trainers, backed by a group of administrative staff at every training centre all over the country.',
      details: language === 'ar'
        ? 'تنقل Rightways لتطوير المهارات تدريب الجودة للعملاء الفرديين وعملائنا التنظيميين الذين يستثمرون بكثافة في فهم الأطر والجمعيات ومعاملات الصناعة. نقبل أن الانغماس في ضرورات شركائنا، والاقتراب منهم بفارق، والحماس للذهاب إلى الميل الإضافي هو ما يغذي العلاقة التجارية الصلبة مع شركاء التوظيف لدينا.'
        : 'Rightways Skill Development imparts Quality training to the individual clients and our organizational clients who invest heavily in understanding the frameworks, association, and industry parameters. We accept that tuning into our partner\'s necessities, approaching them with a difference, and the eagerness to go the additional mile is what nurtures solid business Relationship with our Placement Partners.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      title: language === 'ar' ? 'خدمات إدارة المشاريع' : 'Project Management Services',
      description: language === 'ar'
        ? 'تماشياً مع فلسفة عمل مجموعة Rightways، إلى جانب المرافق والخبرة والخبرة الهيكلية، تقدم Rightways دعم كامل الطيف في خدمات إدارة المشاريع الاستشارية للمقاولين EPC والمقاولين ومقاولي الدفاع الأمريكي وأولئك الذين يديرون مشاريعهم عن بُعد في دول مجلس التعاون الخليجي.'
        : 'In alignment with Rightways Group\'s business philosophy, coupled with the infrastructural facilities, experience, and expertise, Rightways offers full-spectrum Support In Project Management Consultant Services to EPC Contractors, Contractors, US Defense Contractors and those that are operating their projects remotely in the GCC countries.',
      details: language === 'ar'
        ? 'كونها محترمة بين شركات الاستعانة بمصادر خارجية الرئيسية لكشوف المرتبات في المملكة العربية السعودية، نذهب جميعاً لتقديم حلول مناسبة واقتراح خدمات فعالة من حيث التكلفة بشكل استباقي. نحن نجمع بين الوجود العالمي والمعرفة المحلية عندما نشارك ونكون جزءاً من أي مشاريع ثقافة العميل أولاً.'
        : 'Rightways being revered amongst prime payroll outsourcing companies in Saudi Arabia, we go all-out to provide appropriate solutions and proactively propose cost-effective services. We combine a global presence with local knowledge when we participate and be part of any projects.ng client-first culture.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80'
    },
    {
      title: language === 'ar' ? 'توريد القوى العاملة' : 'Manpower Supply',
      description: language === 'ar'
        ? 'طويلة المدى، قصيرة المدى وقوى عاملة طارئة. عمال مهرة وغير مهرة (عمال إلى المستوى الإداري) Rightways هي واحدة من أكثر مقاولي حلول القوى العاملة الموثوقين في المنطقة.'
        : 'Long term, Short term and emergency Manpower. Skilled & unskilled workers (workers to managerial level) Rightways is one of the most trusted Manpower Solution Contractor in the region.',
      details: language === 'ar'
        ? 'نستخدم التكنولوجيا الأكثر كفاءة ومنهجية التوظيف لتوظيف أفضل المواهب لعملائنا المرموقين. "نعطيك الأشخاص المناسبين للوظيفة المناسبة" ندعك تركز على عملك الأساسي من خلال امتصاص مهام التوظيف الخاصة بك لعملائنا. مع قاعدة بيانات ضخمة مخصصة للقوى العاملة منتشرة عبر المملكة، قاعدة بيانات كبيرة (مفتشين، مهندسين، مخططين، إلخ. من عدة دول حسب متطلبات المشروع المحددة).'
        : 'We use the most efficient technology and recruitment methodology to recruit the best talents for our prestigious clients. "We give you the Right People for the Right Job" We let you focus on your core business by absorbing your recruitment tasks for our clients. With our huge dedicated workforce spread across the kingdom, large database (inspectors, Engineers, Planners, etc. from several countries as per the project specific requirements).',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      title: language === 'ar' ? 'إدارة المرافق' : 'Facilities Management',
      description: language === 'ar'
        ? 'كانت Rightways لاعباً متمرساً بين أفضل الشركات في المملكة العربية السعودية التي تقدم خدمات في هذه الصناعة لمدة 37 عاماً الماضية وإدارة المرافق هي منطقة مدروسة جيداً من قبلنا.'
        : 'Rightways has been a seasoned player amongst Saudi Arabia\'s top companies providing services in this industry for the past 37 years and facility management is a territory that\'s well studied by us.',
      details: language === 'ar'
        ? 'تقديم جودة فائقة هي مهمة يتخذها أعضاء فريقنا كمهمة وتحدٍ. خدمات توظيف القوى العاملة هي منطقة ذات أهمية بالغة ولدينا سمعة في تقديم أفضل خيارات الصيانة والإصلاح والتجديد المتاحة لعملائنا ليس فقط في المملكة العربية السعودية ولكن أيضاً حول العالم.'
        : 'To provide superior quality is a task that our team members take as a task and challenge. Manpower staffing services is an area of crucial importance and we have a reputation for giving our clients the best maintenance, repair and refurbishing options available not only in Saudi Arabia but also around the world.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      title: language === 'ar' ? 'إدارة كشوف المرتبات' : 'Payroll Management',
      description: language === 'ar'
        ? 'أصبحت إدارة كشوف المرتبات الفعالة ضرورة لكل منظمة من أجل تبسيط كشوف المرتبات وتعزيز الإنتاجية وتحسين الإدارة، وقد تصاعدت خدمات الاستعانة بمصادر خارجية لإدارة كشوف المرتبات في المملكة العربية السعودية.'
        : 'Efficient payroll management has become a necessity for every organization in order to simplify payroll, boost productivity, and improve administration, payroll management outsourcing services In Saudi Arabia have escalated.',
      details: language === 'ar'
        ? 'في Rightways، نركز بشكل أساسي على الابتكار والنزاهة والأداء. لدينا سنوات من الخبرة في التعامل مع خدمات كشوف المرتبات للشركات وخدمات الاستعانة بمصادر خارجية من البداية إلى النهاية. لذلك، يمكننا بكفاءة تصميم حل خصيصاً لتناسب احتياجات أي منظمة.'
        : 'At Rightways, we mainly focus on innovation, integrity, and performance. We have years of experience in handling corporate payroll services and end-to-end outsourcing services. Therefore, we can efficiently tailor a solution specifically to suit the needs of any organization.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2026&q=80'
    },
    {
      title: language === 'ar' ? 'خدمات تقنية المعلومات' : 'IT Services', 
      description: language === 'ar'
        ? 'هل تسعى لخدمات تقنية المعلومات المؤثرة التي تطور تقدمك؟ إذا كان الأمر كذلك، فإن Rightways هي المكان الذي ينتهي فيه بحثك. لقد أصبحت Rightways مقدم خدمات تقنية المعلومات الأول مع فريق على دراية ومتمرس وحيوي.'
        : 'Do you seek impactful IT services that advance your development? If so, Rightways is where your search ends. Rightways has become a top provider of IT services with a staff that\'s knowledgeable, seasoned, and energetic.',
      details: language === 'ar'
        ? 'من خلال الحلول المتطورة والقيم المميزة، تركز Rightways على توليد نمو قيمة مستدامة. سمعة شركتنا مبنية على مُثُلنا، والتي لها أهمية بالغة لنجاحنا المستمر. كوننا من بين أفضل خدمات التوظيف في الهند، نحن ملتزمون بمدى أساسية نجاحكم بالنسبة لنا. نحن هنا لمساعدتك في إدراك الإمكانات الكاملة لعملك إذا كنت تريد الابتكار في عملياتك، أو تغيير طريقة عمل شركتك، أو تعطيل صناعة.'
        : 'Through cutting-edge solutions and distinctive values, Rightways is focused on generating sustainable value growth. Our company\'s reputation is built on our ideals, which are crucial to our ongoing success. Being amongst the top recruitment services in India, we are adamant about how fundamental your success is to us. We are here to help you realize the full potential of your business if you want to innovate your processes, change the way your company operates, or disrupt an industry.',
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80'
    }
  ]

  return (
    <div className={`${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {detailedServices.map((service, index) => (
        <section key={index} className={`py-12 ${index % 2 === 0 ? 'bg-white' : 'bg-gradient-to-br from-blue-50 to-indigo-50'} relative overflow-hidden`}>
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-5">
            <div className={`absolute ${index % 2 === 0 ? 'top-10 right-10' : 'bottom-10 left-10'} w-64 h-64 bg-gradient-to-r from-blue-400/30 to-indigo-500/30 rounded-full blur-2xl animate-pulse`}></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 && language !== 'ar' ? 'lg:grid-flow-col-dense' : ''}`}>
              
              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 && language !== 'ar' ? 'lg:col-start-2' : ''}`}>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-blue-800 mb-4 leading-tight">
                    {service.title}
                  </h2>
                  <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-4"></div>
                </div>
                
                <p className="text-base lg:text-lg text-gray-700 leading-relaxed mb-4">
                  {service.description}
                </p>
                
                <p className="text-sm lg:text-base text-gray-600 leading-relaxed mb-6">
                  {service.details}
                </p>
                
                <button className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden">
                  <span className="relative z-10">
                    {language === 'ar' ? 'اعرف المزيد' : 'Know More'}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>

              {/* Image */}
              <div className={`${index % 2 === 1 && language !== 'ar' ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-indigo-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl p-2 shadow-2xl transform group-hover:scale-105 transition-all duration-500">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className={`absolute ${index % 2 === 0 ? 'top-32 right-32' : 'bottom-32 left-32'} w-4 h-4 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full opacity-40 animate-bounce shadow-lg`}></div>
          <div className={`absolute ${index % 2 === 0 ? 'bottom-40 left-40' : 'top-40 right-40'} w-6 h-6 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full opacity-30 animate-pulse shadow-lg`}></div>
        </section>
      ))}
    </div>
  )
}

export default ServicesSection