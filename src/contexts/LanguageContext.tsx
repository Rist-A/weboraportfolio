import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'am';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.getStarted': 'Get Started',
    
    // Hero
    'hero.tagline1': 'Digitalizing the World',
    'hero.subtitle1': 'Transform your business with cutting-edge technology solutions that drive innovation and growth.',
    'hero.tagline2': 'Innovation Meets Excellence',
    'hero.subtitle2': 'Premium digital solutions crafted with precision for businesses that demand the extraordinary.',
    'hero.tagline3': 'Global Digital Solutions',
    'hero.subtitle3': 'Connecting businesses worldwide through innovative technology and strategic digital transformation.',
    'hero.badge': 'Premium Tech Solutions',
    'hero.exploreServices': 'Explore Services',
    'hero.viewProjects': 'View Projects',
    'hero.scroll': 'Scroll',
    
    // About
    'about.title': 'About Webora',
    'about.subtitle': 'We are a team of passionate technologists dedicated to transforming businesses through innovative digital solutions.',
    'about.mission.title': 'Our Mission',
    'about.mission.desc': 'To digitalize the world by providing cutting-edge technology solutions that empower businesses to thrive in the digital age.',
    'about.vision.title': 'Our Vision',
    'about.vision.desc': 'To be the leading technology partner for businesses worldwide, known for innovation, quality, and exceptional service.',
    'about.values.title': 'Core Values',
    'about.values.desc': 'Excellence, Innovation, Integrity, and Customer-Centricity guide everything we do.',
    'about.team.title': 'Our Expert Team',
    'about.team.subtitle': 'Meet the brilliant minds behind Webora Technology Solution',
    'about.team.tech': 'Technical Team',
    'about.team.tech.role': 'Development & Engineering',
    'about.team.tech.desc': 'Expert developers crafting innovative solutions',
    'about.team.creative': 'Creative Team',
    'about.team.creative.role': 'Design & Branding',
    'about.team.creative.desc': 'Designers creating stunning visual experiences',
    'about.team.support': 'Support Team',
    'about.team.support.role': 'Customer Success',
    'about.team.support.desc': 'Dedicated professionals ensuring client satisfaction',
    'about.stats.years': 'Years Experience',
    'about.stats.projects': 'Projects Completed',
    'about.stats.clients': 'Happy Clients',
    'about.stats.support': 'Support',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive digital solutions tailored to elevate your business to new heights',
    'services.learnMore': 'Learn More',
    'services.digital.title': 'Digital Menu Systems',
    'services.digital.desc': 'Revolutionary QR-based digital menu solutions for restaurants, hotels, and cafes with real-time updates.',
    'services.digital.f1': 'QR Code Integration',
    'services.digital.f2': 'Real-time Updates',
    'services.digital.f3': 'Multi-language Support',
    'services.web.title': 'Business Website Development',
    'services.web.desc': 'Custom-built, responsive websites that capture your brand essence and drive conversions.',
    'services.web.f1': 'Responsive Design',
    'services.web.f2': 'SEO Optimized',
    'services.web.f3': 'Fast Loading',
    'services.branding.title': 'Branding & Digital Solutions',
    'services.branding.desc': 'Complete brand identity design and digital marketing strategies to establish your market presence.',
    'services.branding.f1': 'Logo Design',
    'services.branding.f2': 'Brand Guidelines',
    'services.branding.f3': 'Digital Marketing',
    'services.software.title': 'Custom Enterprise Software',
    'services.software.desc': 'Tailored software solutions designed to streamline your operations and boost productivity.',
    'services.software.f1': 'Custom Development',
    'services.software.f2': 'System Integration',
    'services.software.f3': 'Scalable Architecture',
    'services.it.title': 'IT Support & Consultancy',
    'services.it.desc': 'Expert technical support and strategic IT consulting to keep your business running smoothly.',
    'services.it.f1': '24/7 Support',
    'services.it.f2': 'Network Security',
    'services.it.f3': 'Cloud Solutions',
    
    // Projects
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Explore our portfolio of premium digital solutions and innovative products',
    'projects.viewMore': 'View More Projects',
    'projects.qrWool.title': 'QR Menu on Wool Fabric',
    'projects.qrWool.desc': 'Elegant QR code menu printed on premium wool fabric for luxury dining establishments.',
    'projects.qrWool.cat': 'Digital Menu',
    'projects.qrMica.title': 'QR Menu on Mica Surface',
    'projects.qrMica.desc': 'Sophisticated QR code display on polished mica with stunning light reflection.',
    'projects.qrMica.cat': 'Digital Menu',
    'projects.qrWood.title': 'QR Menu on Wooden Plate',
    'projects.qrWood.desc': 'Rustic elegance with laser-engraved QR codes on premium wooden plates.',
    'projects.qrWood.cat': 'Digital Menu',
    'projects.qrStand.title': 'Luxury QR Stand Display',
    'projects.qrStand.desc': 'Premium standing display unit with integrated QR technology for upscale venues.',
    'projects.qrStand.cat': 'Premium Display',
    
    // Testimonials
    'testimonials.title': 'Client Testimonials',
    'testimonials.subtitle': 'What our valued clients say about their experience with Webora',
    
    // Why Choose Us
    'why.title': 'The Webora Advantage',
    'why.subtitle': 'Discover why leading businesses trust us to drive their digital transformation',
    'why.cta': 'Start Your Project',
    'why.speed.title': 'Lightning Fast Delivery',
    'why.speed.desc': 'We deliver projects on time without compromising quality, ensuring your business stays ahead of the competition.',
    'why.security.title': 'Enterprise-Grade Security',
    'why.security.desc': 'Your data and systems are protected with state-of-the-art security measures and best practices.',
    'why.quality.title': 'Premium Quality',
    'why.quality.desc': 'Every project is crafted with meticulous attention to detail, delivering excellence that exceeds expectations.',
    'why.innovation.title': 'Innovative Solutions',
    'why.innovation.desc': 'We leverage cutting-edge technologies to create forward-thinking solutions that future-proof your business.',
    'why.support.title': 'Professional Support',
    'why.support.desc': 'Our dedicated team provides ongoing support and maintenance to ensure your systems run flawlessly.',
    
    // Contact
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Ready to transform your business? Let\'s discuss your project.',
    'contact.info': 'Contact Information',
    'contact.phone': 'Phone Numbers',
    'contact.email': 'Email Address',
    'contact.hours': 'Business Hours',
    'contact.hoursValue': 'Mon - Sat: 9:00 AM - 6:00 PM',
    'contact.form.title': 'Send us a Message',
    'contact.form.name': 'Your Name',
    'contact.form.email': 'Your Email',
    'contact.form.message': 'Your Message',
    'contact.form.submit': 'Send Message',
    'contact.form.sending': 'Sending...',
    'contact.form.success': 'Message Sent!',
    'contact.form.successDesc': 'We\'ll get back to you within 24 hours.',
    
    // Footer
    'footer.desc': 'Premium technology solutions for businesses that demand excellence. Digitalizing the world, one project at a time.',
    'footer.company': 'Company',
    'footer.services': 'Services',
    'footer.about': 'About Us',
    'footer.projects': 'Projects',
    'footer.careers': 'Careers',
    'footer.webDev': 'Web Development',
    'footer.digitalMenu': 'Digital Menus',
    'footer.branding': 'Branding',
    'footer.itSupport': 'IT Support',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
  },
  am: {
    // Navbar
    'nav.home': 'መነሻ',
    'nav.about': 'ስለ እኛ',
    'nav.services': 'አገልግሎቶች',
    'nav.projects': 'ፕሮጀክቶች',
    'nav.testimonials': 'ምስክርነቶች',
    'nav.contact': 'ያግኙን',
    'nav.getStarted': 'ይጀምሩ',
    
    // Hero
    'hero.tagline1': 'ዓለምን ዲጂታል ማድረግ',
    'hero.subtitle1': 'ንግድዎን በዘመናዊ ቴክኖሎጂ መፍትሄዎች ያሳድጉ።',
    'hero.tagline2': 'ፈጠራ ከልህቀት ጋር',
    'hero.subtitle2': 'ልዩ ጥራት ለሚፈልጉ ንግዶች በጥንቃቄ የተሰሩ ዲጂታል መፍትሄዎች።',
    'hero.tagline3': 'ዓለም አቀፍ ዲጂታል መፍትሄዎች',
    'hero.subtitle3': 'ንግዶችን በቴክኖሎጂ ፈጠራ እና ስትራቴጂካዊ ዲጂታል ለውጥ በዓለም አቀፍ ደረጃ ማገናኘት።',
    'hero.badge': 'ፕሪሚየም ቴክ መፍትሄዎች',
    'hero.exploreServices': 'አገልግሎቶችን ይመልከቱ',
    'hero.viewProjects': 'ፕሮጀክቶችን ይመልከቱ',
    'hero.scroll': 'ወደ ታች ይሸብልሉ',
    
    // About
    'about.title': 'ስለ ዌቦራ',
    'about.subtitle': 'ንግዶችን በፈጠራ ዲጂታል መፍትሄዎች ለመለወጥ የተሰጡ የቴክኖሎጂ ባለሙያዎች ቡድን ነን።',
    'about.mission.title': 'ተልዕኮአችን',
    'about.mission.desc': 'ንግዶች በዲጂታል ዘመን እንዲበለጽጉ የሚያስችሉ ዘመናዊ የቴክኖሎጂ መፍትሄዎችን በማቅረብ ዓለምን ዲጂታል ማድረግ።',
    'about.vision.title': 'ራዕያችን',
    'about.vision.desc': 'በፈጠራ፣ በጥራት እና በልዩ አገልግሎት የሚታወቅ ለዓለም አቀፍ ንግዶች ግንባር ቀደም የቴክኖሎጂ አጋር መሆን።',
    'about.values.title': 'ዋና እሴቶች',
    'about.values.desc': 'ልህቀት፣ ፈጠራ፣ ታማኝነት እና ደንበኛ-ተኮርነት በምንሰራው ሁሉ ይመራናል።',
    'about.team.title': 'የባለሙያ ቡድናችን',
    'about.team.subtitle': 'ከዌቦራ ቴክኖሎጂ መፍትሄ በስተጀርባ ያሉትን ብሩህ አእምሮዎች ይመልከቱ',
    'about.team.tech': 'የቴክኒክ ቡድን',
    'about.team.tech.role': 'ልማት እና ምህንድስና',
    'about.team.tech.desc': 'ፈጠራዊ መፍትሄዎችን የሚፈጥሩ ባለሙያ ገንቢዎች',
    'about.team.creative': 'የፈጠራ ቡድን',
    'about.team.creative.role': 'ንድፍ እና ብራንዲንግ',
    'about.team.creative.desc': 'አስደናቂ ምስላዊ ተሞክሮዎችን የሚፈጥሩ ዲዛይነሮች',
    'about.team.support': 'የድጋፍ ቡድን',
    'about.team.support.role': 'የደንበኛ ስኬት',
    'about.team.support.desc': 'የደንበኛ እርካታን የሚያረጋግጡ ሙያተኞች',
    'about.stats.years': 'ዓመታት ልምድ',
    'about.stats.projects': 'የተጠናቀቁ ፕሮጀክቶች',
    'about.stats.clients': 'ደስተኛ ደንበኞች',
    'about.stats.support': 'ድጋፍ',
    
    // Services
    'services.title': 'አገልግሎቶቻችን',
    'services.subtitle': 'ንግድዎን ወደ አዲስ ከፍታ ለማሳደግ የተዘጋጁ ሁሉን አቀፍ ዲጂታል መፍትሄዎች',
    'services.learnMore': 'ተጨማሪ ይወቁ',
    'services.digital.title': 'ዲጂታል ምናሌ ስርዓቶች',
    'services.digital.desc': 'ለምግብ ቤቶች፣ ሆቴሎች እና ካፌዎች QR ላይ የተመሰረተ ዲጂታል ምናሌ መፍትሄዎች።',
    'services.digital.f1': 'QR ኮድ ውህደት',
    'services.digital.f2': 'ፈጣን ማዘመን',
    'services.digital.f3': 'ብዙ ቋንቋ ድጋፍ',
    'services.web.title': 'የንግድ ድረ-ገጽ ልማት',
    'services.web.desc': 'የብራንድ ማንነትዎን የሚያንጸባርቁ ብጁ፣ ምላሽ ሰጪ ድረ-ገጾች።',
    'services.web.f1': 'ምላሽ ሰጪ ንድፍ',
    'services.web.f2': 'SEO የተመቻቸ',
    'services.web.f3': 'ፈጣን መጫኛ',
    'services.branding.title': 'ብራንዲንግ እና ዲጂታል መፍትሄዎች',
    'services.branding.desc': 'የገበያ መገኘትዎን ለማጠናከር የተሟላ የብራንድ ማንነት ንድፍ እና ዲጂታል ግብይት ስትራቴጂዎች።',
    'services.branding.f1': 'ሎጎ ንድፍ',
    'services.branding.f2': 'የብራንድ መመሪያዎች',
    'services.branding.f3': 'ዲጂታል ግብይት',
    'services.software.title': 'ብጁ የድርጅት ሶፍትዌር',
    'services.software.desc': 'ስራዎን ለማቀላጠፍ እና ምርታማነትን ለማሳደግ የተዘጋጁ ብጁ ሶፍትዌር መፍትሄዎች።',
    'services.software.f1': 'ብጁ ልማት',
    'services.software.f2': 'የስርዓት ውህደት',
    'services.software.f3': 'ሊሰፋ የሚችል አርክቴክቸር',
    'services.it.title': 'IT ድጋፍ እና ማማከር',
    'services.it.desc': 'ንግድዎ በተቀላጠፈ ሁኔታ እንዲሄድ የሚያደርግ ባለሙያ ቴክኒካል ድጋፍ እና ስትራቴጂካዊ IT ምክክር።',
    'services.it.f1': '24/7 ድጋፍ',
    'services.it.f2': 'የአውታረ መረብ ደህንነት',
    'services.it.f3': 'የደመና መፍትሄዎች',
    
    // Projects
    'projects.title': 'ተለይተው የቀረቡ ፕሮጀክቶች',
    'projects.subtitle': 'የፕሪሚየም ዲጂታል መፍትሄዎቻችንን እና ፈጠራዊ ምርቶቻችንን ይመልከቱ',
    'projects.viewMore': 'ተጨማሪ ፕሮጀክቶችን ይመልከቱ',
    'projects.qrWool.title': 'በሱፍ ጨርቅ ላይ QR ምናሌ',
    'projects.qrWool.desc': 'ለቅንጦት ምግብ ቤቶች በፕሪሚየም ሱፍ ጨርቅ ላይ የታተመ ቅንጡ QR ኮድ ምናሌ።',
    'projects.qrWool.cat': 'ዲጂታል ምናሌ',
    'projects.qrMica.title': 'በሚካ ገጽ ላይ QR ምናሌ',
    'projects.qrMica.desc': 'አስደናቂ የብርሃን ንጸባረቅ ባለው የተወለወለ ሚካ ላይ የተራቀቀ QR ኮድ ማሳያ።',
    'projects.qrMica.cat': 'ዲጂታል ምናሌ',
    'projects.qrWood.title': 'በእንጨት ሳህን ላይ QR ምናሌ',
    'projects.qrWood.desc': 'በፕሪሚየም የእንጨት ሳህኖች ላይ በሌዘር የተቀረጹ QR ኮዶች።',
    'projects.qrWood.cat': 'ዲጂታል ምናሌ',
    'projects.qrStand.title': 'የቅንጦት QR ስታንድ ማሳያ',
    'projects.qrStand.desc': 'ለከፍተኛ ደረጃ ቦታዎች የተቀናጀ QR ቴክኖሎጂ ያለው ፕሪሚየም ቆመው ማሳያ ክፍል።',
    'projects.qrStand.cat': 'ፕሪሚየም ማሳያ',
    
    // Testimonials
    'testimonials.title': 'የደንበኛ ምስክርነቶች',
    'testimonials.subtitle': 'ዋጋ ያላቸው ደንበኞቻችን ከዌቦራ ጋር ስላላቸው ተሞክሮ የሚሉት',
    
    // Why Choose Us
    'why.title': 'የዌቦራ ጥቅም',
    'why.subtitle': 'ግንባር ቀደም ንግዶች ዲጂታል ለውጣቸውን ለማራመድ ለምን እኛን እንደሚያምኑ ይወቁ',
    'why.cta': 'ፕሮጀክትዎን ይጀምሩ',
    'why.speed.title': 'መብረቅ ፈጣን አቅርቦት',
    'why.speed.desc': 'ጥራትን ሳንጎዳ ፕሮጀክቶችን በሰዓቱ እናቀርባለን፣ ይህም ንግድዎ ከውድድሩ ቀድሞ እንዲቆይ ያደርጋል።',
    'why.security.title': 'የድርጅት-ደረጃ ደህንነት',
    'why.security.desc': 'ዳታዎ እና ስርዓቶችዎ በዘመናዊ የደህንነት እርምጃዎች እና ምርጥ ተግባራት ይጠበቃሉ።',
    'why.quality.title': 'ፕሪሚየም ጥራት',
    'why.quality.desc': 'እያንዳንዱ ፕሮጀክት በጥንቃቄ ትኩረት ተሰጥቶ ይሰራል፣ ከሚጠበቀው በላይ ልህቀትን ያቀርባል።',
    'why.innovation.title': 'ፈጠራዊ መፍትሄዎች',
    'why.innovation.desc': 'ንግድዎን ለወደፊት የሚያጸና ወደፊት አስተሳሰብ መፍትሄዎችን ለመፍጠር ዘመናዊ ቴክኖሎጂዎችን እንጠቀማለን።',
    'why.support.title': 'ሙያዊ ድጋፍ',
    'why.support.desc': 'የተሰጠ ቡድናችን ስርዓቶችዎ ያለችግር እንዲሰሩ ለማረጋገጥ ቀጣይ ድጋፍ እና ጥገና ይሰጣል።',
    
    // Contact
    'contact.title': 'ያግኙን',
    'contact.subtitle': 'ንግድዎን ለመለወጥ ዝግጁ ነዎት? ስለ ፕሮጀክትዎ እንወያይ።',
    'contact.info': 'የመገኛ መረጃ',
    'contact.phone': 'ስልክ ቁጥሮች',
    'contact.email': 'ኢሜይል አድራሻ',
    'contact.hours': 'የስራ ሰዓታት',
    'contact.hoursValue': 'ሰኞ - ቅዳሜ: 9:00 ጥዋት - 6:00 ከሰዓት',
    'contact.form.title': 'መልእክት ይላኩልን',
    'contact.form.name': 'ስምዎ',
    'contact.form.email': 'ኢሜይልዎ',
    'contact.form.message': 'መልእክትዎ',
    'contact.form.submit': 'መልእክት ይላኩ',
    'contact.form.sending': 'በመላክ ላይ...',
    'contact.form.success': 'መልእክት ተልኳል!',
    'contact.form.successDesc': 'በ24 ሰዓታት ውስጥ እንመልስልዎታለን።',
    
    // Footer
    'footer.desc': 'ልህቀትን ለሚፈልጉ ንግዶች ፕሪሚየም የቴክኖሎጂ መፍትሄዎች። ዓለምን ዲጂታል ማድረግ፣ አንድ ፕሮጀክት በአንድ ጊዜ።',
    'footer.company': 'ኩባንያ',
    'footer.services': 'አገልግሎቶች',
    'footer.about': 'ስለ እኛ',
    'footer.projects': 'ፕሮጀክቶች',
    'footer.careers': 'ስራ',
    'footer.webDev': 'ድረ-ገጽ ልማት',
    'footer.digitalMenu': 'ዲጂታል ምናሌዎች',
    'footer.branding': 'ብራንዲንግ',
    'footer.itSupport': 'IT ድጋፍ',
    'footer.rights': 'ሁሉም መብቶች የተጠበቁ ናቸው።',
    'footer.privacy': 'የግላዊነት ፖሊሲ',
    'footer.terms': 'የአገልግሎት ውሎች',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};