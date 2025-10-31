import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import './Home.css';

const Home = () => {
  const { language } = useLanguage();

  const content = {
    tr: {
      hero: {
        title: 'AKER OTOMOTİV',
        subtitle: 'Profesyonel Otomotiv Hizmetleri',
        description: 'Araçlarınızın bakım, onarım ve tüm ihtiyaçları için güvenilir çözüm ortağınız. Yılların deneyimi ve uzman ekibimizle hizmetinizdeyiz.',
        cta1: 'Hizmetlerimizi Keşfedin',
        cta2: 'İletişime Geçin'
      },
      features: {
        title: 'Neden AKER OTOMOTİV?',
        subtitle: 'Müşteri memnuniyeti odaklı hizmet anlayışımız',
        items: [
          {
            icon: '🔧',
            title: 'Uzman Teknik Ekip',
            description: 'Deneyimli ve sertifikalı teknisyenlerimizle en kaliteli hizmeti sunuyoruz.'
          },
          {
            icon: '⚡',
            title: 'Hızlı Servis',
            description: 'Modern ekipmanlarımız ve verimli süreçlerimizle hızlı çözümler üretiyoruz.'
          },
          {
            icon: '🛡️',
            title: 'Güvenilir Kalite',
            description: 'Orijinal yedek parçalar ve kaliteli işçilikle araçlarınızın güvenliğini sağlıyoruz.'
          },
          {
            icon: '💰',
            title: 'Uygun Fiyatlar',
            description: 'Rekabetçi fiyatlarımızla kaliteli hizmeti herkes için erişilebilir kılıyoruz.'
          }
        ]
      },
      services: {
        title: 'Hizmetlerimiz',
        subtitle: 'Araçlarınız için kapsamlı çözümler',
        items: [
          {
            icon: '🔧',
            title: 'Araç Bakımı',
            description: 'Düzenli bakım hizmetleri ile araçlarınızın performansını koruyoruz.',
            link: '/services'
          },
          {
            icon: '🔨',
            title: 'Onarım Hizmetleri',
            description: 'Motor, fren, elektrik ve tüm sistem onarımlarında uzmanız.',
            link: '/services'
          },
          {
            icon: '🔍',
            title: 'Muayene Hizmetleri',
            description: 'Araç muayene işlemlerinizde size yardımcı oluyoruz.',
            link: '/services'
          },
          {
            icon: '🛠️',
            title: 'Yedek Parça',
            description: 'Orijinal ve kaliteli yedek parçalar için doğru adres.',
            link: '/products'
          }
        ]
      },
      stats: {
        title: 'Rakamlarla AKER OTOMOTİV',
        items: [
          { number: '15+', label: 'Yıllık Deneyim' },
          { number: '5000+', label: 'Mutlu Müşteri' },
          { number: '10000+', label: 'Tamamlanan İş' },
          { number: '24/7', label: 'Acil Servis' }
        ]
      },
      cta: {
        title: 'Araçlarınız İçin En İyi Hizmeti Alın',
        subtitle: 'Uzman ekibimizle iletişime geçin ve ihtiyaçlarınızı birlikte değerlendirelim.',
        button: 'Hemen İletişime Geçin'
      }
    },
    en: {
      hero: {
        title: 'AKER OTOMOTİV',
        subtitle: 'Professional Automotive Services',
        description: 'Your reliable solution partner for all your vehicle maintenance, repair and needs. We are at your service with years of experience and our expert team.',
        cta1: 'Discover Our Services',
        cta2: 'Get in Touch'
      },
      features: {
        title: 'Why AKER OTOMOTİV?',
        subtitle: 'Our customer satisfaction focused service approach',
        items: [
          {
            icon: '🔧',
            title: 'Expert Technical Team',
            description: 'We provide the highest quality service with our experienced and certified technicians.'
          },
          {
            icon: '⚡',
            title: 'Fast Service',
            description: 'We provide fast solutions with our modern equipment and efficient processes.'
          },
          {
            icon: '🛡️',
            title: 'Reliable Quality',
            description: 'We ensure the safety of your vehicles with original spare parts and quality workmanship.'
          },
          {
            icon: '💰',
            title: 'Affordable Prices',
            description: 'We make quality service accessible to everyone with our competitive prices.'
          }
        ]
      },
      services: {
        title: 'Our Services',
        subtitle: 'Comprehensive solutions for your vehicles',
        items: [
          {
            icon: '🔧',
            title: 'Vehicle Maintenance',
            description: 'We maintain the performance of your vehicles with regular maintenance services.',
            link: '/services'
          },
          {
            icon: '🔨',
            title: 'Repair Services',
            description: 'We are experts in engine, brake, electrical and all system repairs.',
            link: '/services'
          },
          {
            icon: '🔍',
            title: 'Inspection Services',
            description: 'We help you with your vehicle inspection procedures.',
            link: '/services'
          },
          {
            icon: '🛠️',
            title: 'Spare Parts',
            description: 'The right address for original and quality spare parts.',
            link: '/products'
          }
        ]
      },
      stats: {
        title: 'AKER OTOMOTİV in Numbers',
        items: [
          { number: '15+', label: 'Years of Experience' },
          { number: '5000+', label: 'Happy Customers' },
          { number: '10000+', label: 'Completed Jobs' },
          { number: '24/7', label: 'Emergency Service' }
        ]
      },
      cta: {
        title: 'Get the Best Service for Your Vehicles',
        subtitle: 'Contact our expert team and let\'s evaluate your needs together.',
        button: 'Contact Now'
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{currentContent.hero.title}</h1>
            <h2 className="hero-subtitle">{currentContent.hero.subtitle}</h2>
            <p className="hero-description">{currentContent.hero.description}</p>
            <div className="hero-cta">
              <Link to="/services" className="btn btn-primary">
                {currentContent.hero.cta1}
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                {currentContent.hero.cta2}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.features.title}</h2>
            <p className="section-subtitle">{currentContent.features.subtitle}</p>
          </div>
          <div className="row">
            {currentContent.features.items.map((feature, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="feature-card fade-in-up">
                  <div className="feature-icon">
                    <span>{feature.icon}</span>
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.services.title}</h2>
            <p className="section-subtitle">{currentContent.services.subtitle}</p>
          </div>
          <div className="services-grid">
            {currentContent.services.items.map((service, index) => (
              <div key={index} className="service-card fade-in-up">
                <div className="service-icon">
                  <span>{service.icon}</span>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <Link to={service.link} className="btn btn-outline">
                  {language === 'tr' ? 'Detaylar' : 'Details'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.stats.title}</h2>
          </div>
          <div className="row">
            {currentContent.stats.items.map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="stat-card fade-in-up">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">{currentContent.cta.title}</h2>
            <p className="cta-subtitle">{currentContent.cta.subtitle}</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {currentContent.cta.button}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
