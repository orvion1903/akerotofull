import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import './About.css';

const About = () => {
  const { language } = useLanguage();

  const content = {
    tr: {
      hero: {
        title: 'Hakkımızda',
        subtitle: 'AKER OTOMOTİV Ailesi'
      },
      story: {
        title: 'Hikayemiz',
        content: 'AKER OTOMOTİV olarak, 2009 yılından beri otomotiv sektöründe hizmet vermekteyiz. Müşteri memnuniyetini ön planda tutan anlayışımızla, araç sahiplerinin güvenilir çözüm ortağı olmayı hedefliyoruz. Yılların deneyimi ve sürekli gelişen teknoloji bilgimizle, araçlarınızın tüm ihtiyaçlarını karşılıyoruz.'
      },
      mission: {
        title: 'Misyonumuz',
        content: 'Müşterilerimizin araçlarını en iyi şekilde korumak ve bakımını sağlamak, deneyimli ekibimizle hızlı, güvenilir ve şeffaf hizmet sunmak; sürekli gelişim ve teknolojiyi takip ederek sektörde fark yaratmak.'
      },
      vision: {
        title: 'Vizyonumuz',
        content: 'Aker Otomotiv olarak, Türkiye\'de araç sahipleri için güvenilir, yenilikçi ve sürdürülebilir otomotiv hizmetlerinin öncüsü olmak; müşterilerimizin beklentilerini aşan kalite ve teknoloji sunmak.'
      },
      values: {
        title: 'Değerlerimiz',
        items: [
          {
            icon: '🎯',
            title: 'Kalite',
            description: 'Her işte en yüksek kalite standartlarını uygularız.'
          },
          {
            icon: '🤝',
            title: 'Güvenilirlik',
            description: 'Müşterilerimizin güvenini kazanmak bizim önceliğimizdir.'
          },
          {
            icon: '💡',
            title: 'İnovasyon',
            description: 'Sürekli gelişim ve yenilikçi çözümler üretiriz.'
          },
          {
            icon: '❤️',
            title: 'Müşteri Odaklılık',
            description: 'Müşteri memnuniyeti tüm faaliyetlerimizin merkezindedir.'
          }
        ]
      },
      team: {
        title: 'Ekibimiz',
        subtitle: 'Uzman ve Deneyimli Teknisyenlerimiz',
        description: '15+ yıllık deneyime sahip uzman ekibimiz, sürekli eğitim ve gelişim programlarıyla kendilerini yenilemektedir. Her birimiz, müşterilerimize en iyi hizmeti sunmak için çalışmaktadır.'
      },
      experience: {
        title: 'Deneyimimiz',
        items: [
          { number: '15+', label: 'Yıllık Deneyim' },
          { number: '5000+', label: 'Mutlu Müşteri' },
          { number: '10000+', label: 'Tamamlanan İş' },
          { number: '50+', label: 'Uzman Teknisyen' }
        ]
      }
    },
    en: {
      hero: {
        title: 'About Us',
        subtitle: 'AKER OTOMOTİV Family'
      },
      story: {
        title: 'Our Story',
        content: 'As AKER OTOMOTİV, we have been serving in the automotive sector since 2009. With our customer satisfaction-focused approach, we aim to be the reliable solution partner of vehicle owners. With years of experience and our constantly developing technology knowledge, we meet all the needs of your vehicles.'
      },
      mission: {
        title: 'Our Mission',
        content: 'To protect and maintain our customers\' vehicles in the best way, to provide fast, reliable and transparent service with our experienced team; to make a difference in the sector by following continuous development and technology.'
      },
      vision: {
        title: 'Our Vision',
        content: 'As Aker Otomotiv, to be the pioneer of reliable, innovative and sustainable automotive services for vehicle owners in Turkey; to provide quality and technology that exceeds our customers\' expectations.'
      },
      values: {
        title: 'Our Values',
        items: [
          {
            icon: '🎯',
            title: 'Quality',
            description: 'We apply the highest quality standards in every job.'
          },
          {
            icon: '🤝',
            title: 'Reliability',
            description: 'Gaining the trust of our customers is our priority.'
          },
          {
            icon: '💡',
            title: 'Innovation',
            description: 'We produce continuous development and innovative solutions.'
          },
          {
            icon: '❤️',
            title: 'Customer Focus',
            description: 'Customer satisfaction is at the center of all our activities.'
          }
        ]
      },
      team: {
        title: 'Our Team',
        subtitle: 'Expert and Experienced Technicians',
        description: 'Our expert team with 15+ years of experience constantly renews themselves through continuous training and development programs. Each of us works to provide the best service to our customers.'
      },
      experience: {
        title: 'Our Experience',
        items: [
          { number: '15+', label: 'Years of Experience' },
          { number: '5000+', label: 'Happy Customers' },
          { number: '10000+', label: 'Completed Jobs' },
          { number: '50+', label: 'Expert Technicians' }
        ]
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{currentContent.hero.title}</h1>
            <p className="hero-subtitle">{currentContent.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section story">
        <div className="container">
          <div className="row">
            <div className="col-6">
              <div className="content-block">
                <h2 className="section-title">{currentContent.story.title}</h2>
                <p className="content-text">{currentContent.story.content}</p>
              </div>
            </div>
            <div className="col-6">
              <div className="image-block">
                <div className="placeholder-image">
                  <span className="image-icon">🏢</span>
                  <p>AKER OTOMOTİV Merkez</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section mission-vision">
        <div className="container">
          <div className="row">
            <div className="col-6">
              <div className="card mission-card">
                <div className="card-body">
                  <div className="card-icon">🎯</div>
                  <h3 className="card-title">{currentContent.mission.title}</h3>
                  <p className="card-text">{currentContent.mission.content}</p>
                </div>
              </div>
            </div>
            <div className="col-6">
              <div className="card vision-card">
                <div className="card-body">
                  <div className="card-icon">👁️</div>
                  <h3 className="card-title">{currentContent.vision.title}</h3>
                  <p className="card-text">{currentContent.vision.content}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.values.title}</h2>
          </div>
          <div className="row">
            {currentContent.values.items.map((value, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.team.title}</h2>
            <p className="section-subtitle">{currentContent.team.subtitle}</p>
          </div>
          <div className="team-content">
            <div className="row">
              <div className="col-6">
                <div className="team-description">
                  <p>{currentContent.team.description}</p>
                  <div className="team-cta">
                    <Link to="/contact" className="btn btn-secondary">
                      {language === 'tr' ? 'Uzman Ekibimizle İletişime Geçin' : 'Contact Our Expert Team'}
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="team-image">
                  <div className="placeholder-image">
                    <span className="image-icon">👥</span>
                    <p>Uzman Ekibimiz</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section experience">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.experience.title}</h2>
          </div>
          <div className="row">
            {currentContent.experience.items.map((item, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="experience-card">
                  <div className="experience-number">{item.number}</div>
                  <div className="experience-label">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
