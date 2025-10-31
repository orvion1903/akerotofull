import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Services.css';

const Services = () => {
  const { language } = useLanguage();

  const content = {
    tr: {
      hero: {
        title: 'Hizmetlerimiz',
        subtitle: 'Profesyonel Otomotiv Çözümleri'
      },
      mainServices: {
        title: 'Ana Hizmetlerimiz',
        subtitle: 'Araçlarınız için kapsamlı bakım ve onarım hizmetleri',
        items: [
          {
            icon: '🔧',
            title: 'Araç Bakımı',
            description: 'Düzenli bakım hizmetleri ile araçlarınızın performansını koruyoruz. Motor yağı değişimi, filtre değişimi, fren kontrolü ve tüm periyodik bakımlar.',
            features: ['Motor Yağı Değişimi', 'Filtre Değişimi', 'Fren Kontrolü', 'Periyodik Bakım']
          },
          {
            icon: '🔨',
            title: 'Motor Onarımı',
            description: 'Motor arızalarında uzman ekibimizle hızlı ve güvenilir çözümler sunuyoruz. Tüm marka ve modeller için motor onarım hizmetleri.',
            features: ['Motor Arıza Tespiti', 'Motor Revizyonu', 'Yedek Parça Değişimi', 'Test ve Kalibrasyon']
          },
          {
            icon: '⚡',
            title: 'Elektrik Sistemleri',
            description: 'Araç elektrik sistemlerinde yaşanan sorunları çözüyoruz. Alternatör, marş motoru, akü ve tüm elektrik aksamları.',
            features: ['Alternatör Onarımı', 'Marş Motoru', 'Akü Hizmetleri', 'Elektrik Aksamları']
          },
          {
            icon: '🛞',
            title: 'Fren Sistemi',
            description: 'Güvenliğiniz için fren sistemlerinizi en yüksek kalite standartlarında onarıyoruz. Fren balata, disk, kaliper ve tüm fren aksamları.',
            features: ['Fren Balata Değişimi', 'Fren Disk Onarımı', 'Fren Kaliper Servisi', 'Fren Hidroliği']
          },
          {
            icon: '🌡️',
            title: 'Klima Sistemi',
            description: 'Araç klima sistemlerinizde yaşanan sorunları çözüyoruz. Gaz dolumu, kompresör onarımı ve tüm klima aksamları.',
            features: ['Klima Gaz Dolumu', 'Kompresör Onarımı', 'Klima Filtresi', 'Klima Kontrolü']
          },
          {
            icon: '🔍',
            title: 'Muayene Hizmetleri',
            description: 'Araç muayene işlemlerinizde size yardımcı oluyoruz. Muayene öncesi kontroller ve gerekli düzenlemeler.',
            features: ['Muayene Öncesi Kontrol', 'Emisyon Testi', 'Fren Testi', 'Muayene Hazırlığı']
          }
        ]
      },
      additionalServices: {
        title: 'Ek Hizmetlerimiz',
        subtitle: 'Araçlarınız için özel çözümler',
        items: [
          {
            icon: '🚗',
            title: 'Yedek Parça',
            description: 'Orijinal ve kaliteli yedek parçalar'
          },
          {
            icon: '🚛',
            title: 'Çekici Hizmeti',
            description: '24/7 acil çekici hizmeti'
          },
          {
            icon: '🛡️',
            title: 'Garanti',
            description: 'Tüm işlerimizde garanti'
          },
          {
            icon: '📱',
            title: 'Online Randevu',
            description: 'Kolay online randevu sistemi'
          }
        ]
      },
      process: {
        title: 'Hizmet Sürecimiz',
        subtitle: 'Nasıl çalışıyoruz?',
        steps: [
          {
            number: '1',
            title: 'Randevu',
            description: 'Online veya telefon ile randevu alın'
          },
          {
            number: '2',
            title: 'İnceleme',
            description: 'Aracınızı detaylı olarak inceliyoruz'
          },
          {
            number: '3',
            title: 'Onay',
            description: 'Gerekli işlemleri onayınıza sunuyoruz'
          },
          {
            number: '4',
            title: 'Hizmet',
            description: 'Uzman ekibimizle işlemi gerçekleştiriyoruz'
          },
          {
            number: '5',
            title: 'Teslim',
            description: 'Aracınızı temiz ve hazır halde teslim ediyoruz'
          }
        ]
      },
      cta: {
        title: 'Aracınız İçin Hizmet Alın',
        subtitle: 'Uzman ekibimizle iletişime geçin ve randevu alın.',
        button: 'Randevu Al'
      }
    },
    en: {
      hero: {
        title: 'Our Services',
        subtitle: 'Professional Automotive Solutions'
      },
      mainServices: {
        title: 'Main Services',
        subtitle: 'Comprehensive maintenance and repair services for your vehicles',
        items: [
          {
            icon: '🔧',
            title: 'Vehicle Maintenance',
            description: 'We maintain the performance of your vehicles with regular maintenance services. Engine oil change, filter change, brake control and all periodic maintenance.',
            features: ['Engine Oil Change', 'Filter Change', 'Brake Control', 'Periodic Maintenance']
          },
          {
            icon: '🔨',
            title: 'Engine Repair',
            description: 'We provide fast and reliable solutions for engine failures with our expert team. Engine repair services for all brands and models.',
            features: ['Engine Fault Detection', 'Engine Overhaul', 'Spare Part Replacement', 'Test and Calibration']
          },
          {
            icon: '⚡',
            title: 'Electrical Systems',
            description: 'We solve problems in vehicle electrical systems. Alternator, starter motor, battery and all electrical components.',
            features: ['Alternator Repair', 'Starter Motor', 'Battery Services', 'Electrical Components']
          },
          {
            icon: '🛞',
            title: 'Brake System',
            description: 'We repair your brake systems with the highest quality standards for your safety. Brake pads, discs, calipers and all brake components.',
            features: ['Brake Pad Replacement', 'Brake Disc Repair', 'Brake Caliper Service', 'Brake Hydraulics']
          },
          {
            icon: '🌡️',
            title: 'Air Conditioning',
            description: 'We solve problems in your vehicle air conditioning systems. Gas filling, compressor repair and all air conditioning components.',
            features: ['AC Gas Filling', 'Compressor Repair', 'AC Filter', 'AC Control']
          },
          {
            icon: '🔍',
            title: 'Inspection Services',
            description: 'We help you with your vehicle inspection procedures. Pre-inspection controls and necessary adjustments.',
            features: ['Pre-inspection Control', 'Emission Test', 'Brake Test', 'Inspection Preparation']
          }
        ]
      },
      additionalServices: {
        title: 'Additional Services',
        subtitle: 'Special solutions for your vehicles',
        items: [
          {
            icon: '🚗',
            title: 'Spare Parts',
            description: 'Original and quality spare parts'
          },
          {
            icon: '🚛',
            title: 'Towing Service',
            description: '24/7 emergency towing service'
          },
          {
            icon: '🛡️',
            title: 'Warranty',
            description: 'Warranty on all our work'
          },
          {
            icon: '📱',
            title: 'Online Appointment',
            description: 'Easy online appointment system'
          }
        ]
      },
      process: {
        title: 'Our Service Process',
        subtitle: 'How do we work?',
        steps: [
          {
            number: '1',
            title: 'Appointment',
            description: 'Make an appointment online or by phone'
          },
          {
            number: '2',
            title: 'Inspection',
            description: 'We examine your vehicle in detail'
          },
          {
            number: '3',
            title: 'Approval',
            description: 'We present the necessary procedures for your approval'
          },
          {
            number: '4',
            title: 'Service',
            description: 'We perform the operation with our expert team'
          },
          {
            number: '5',
            title: 'Delivery',
            description: 'We deliver your vehicle clean and ready'
          }
        ]
      },
      cta: {
        title: 'Get Service for Your Vehicle',
        subtitle: 'Contact our expert team and make an appointment.',
        button: 'Make Appointment'
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="services">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{currentContent.hero.title}</h1>
            <p className="hero-subtitle">{currentContent.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="section main-services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.mainServices.title}</h2>
            <p className="section-subtitle">{currentContent.mainServices.subtitle}</p>
          </div>
          <div className="services-grid">
            {currentContent.mainServices.items.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-header">
                  <div className="service-icon">
                    <span>{service.icon}</span>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                </div>
                <div className="service-body">
                  <p className="service-description">{service.description}</p>
                  <div className="service-features">
                    <h4 className="features-title">{language === 'tr' ? 'Hizmet Detayları:' : 'Service Details:'}</h4>
                    <ul className="features-list">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="feature-item">
                          <span className="feature-icon">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section additional-services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.additionalServices.title}</h2>
            <p className="section-subtitle">{currentContent.additionalServices.subtitle}</p>
          </div>
          <div className="row">
            {currentContent.additionalServices.items.map((service, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="additional-service-card">
                  <div className="additional-service-icon">
                    <span>{service.icon}</span>
                  </div>
                  <h3 className="additional-service-title">{service.title}</h3>
                  <p className="additional-service-description">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.process.title}</h2>
            <p className="section-subtitle">{currentContent.process.subtitle}</p>
          </div>
          <div className="process-steps">
            {currentContent.process.steps.map((step, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{step.number}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
                {index < currentContent.process.steps.length - 1 && (
                  <div className="step-arrow">→</div>
                )}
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
            <a href="/contact" className="btn btn-primary btn-lg">
              {currentContent.cta.button}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
