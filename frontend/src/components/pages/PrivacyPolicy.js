import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  const { language } = useLanguage();

  const content = {
    tr: {
      hero: {
        title: 'Gizlilik Politikası',
        subtitle: 'Kişisel Verilerinizin Korunması'
      },
      intro: {
        title: 'Gizlilik Taahhüdümüz',
        content: 'Aker Otomotiv olarak, kullanıcılarımızın gizliliğine büyük önem veriyoruz. Web sitemizi kullanan herkesin kişisel bilgileri güvenli bir şekilde saklanır ve üçüncü şahıslarla paylaşılmaz.'
      },
      collectedInfo: {
        title: 'Toplanan Bilgiler',
        items: [
          'Randevu formu aracılığıyla sağlanan Ad Soyad, Telefon, Araç Marka/Model, Hizmet Seçimi ve Tarih bilgileri',
          'Site kullanım istatistikleri (çerezler ve analizler aracılığıyla anonim olarak)'
        ]
      },
      usage: {
        title: 'Bilgilerin Kullanımı',
        items: [
          'Randevu taleplerini işlemek ve hizmet sunmak',
          'Müşteri iletişimini sağlamak',
          'Hizmet kalitesini artırmak ve site deneyimini iyileştirmek'
        ]
      },
      security: {
        title: 'Gizlilik Güvencesi',
        items: [
          'Kişisel bilgileriniz üçüncü taraflarla paylaşılmaz',
          'E-posta ve WhatsApp yönlendirmeleri yalnızca kullanıcı isteği ile yapılır',
          'Bilgilerinizin güvenliği için gerekli teknik önlemler alınmıştır'
        ]
      },
      contact: {
        title: 'İletişim',
        content: 'Gizlilik politikamız hakkında sorularınız için bizimle iletişime geçebilirsiniz.',
        email: 'info@akerotomotiv.com',
        phone: '+90 (212) 123 45 67'
      }
    },
    en: {
      hero: {
        title: 'Privacy Policy',
        subtitle: 'Protection of Your Personal Data'
      },
      intro: {
        title: 'Our Privacy Commitment',
        content: 'As Aker Otomotiv, we attach great importance to the privacy of our users. Personal information of everyone who uses our website is stored securely and is not shared with third parties.'
      },
      collectedInfo: {
        title: 'Collected Information',
        items: [
          'Name, Phone, Vehicle Brand/Model, Service Selection and Date information provided through the appointment form',
          'Site usage statistics (anonymously through cookies and analytics)'
        ]
      },
      usage: {
        title: 'Use of Information',
        items: [
          'To process appointment requests and provide services',
          'To ensure customer communication',
          'To improve service quality and enhance site experience'
        ]
      },
      security: {
        title: 'Privacy Assurance',
        items: [
          'Your personal information is not shared with third parties',
          'Email and WhatsApp redirects are only made at user request',
          'Necessary technical measures have been taken for the security of your information'
        ]
      },
      contact: {
        title: 'Contact',
        content: 'You can contact us for questions about our privacy policy.',
        email: 'info@akerotomotiv.com',
        phone: '+90 (212) 123 45 67'
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="privacy-policy">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{currentContent.hero.title}</h1>
            <p className="hero-subtitle">{currentContent.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="section content">
        <div className="container">
          <div className="content-wrapper">
            {/* Introduction */}
            <div className="content-section">
              <h2 className="section-title">{currentContent.intro.title}</h2>
              <p className="content-text">{currentContent.intro.content}</p>
            </div>

            {/* Collected Information */}
            <div className="content-section">
              <h2 className="section-title">{currentContent.collectedInfo.title}</h2>
              <ul className="content-list">
                {currentContent.collectedInfo.items.map((item, index) => (
                  <li key={index} className="list-item">
                    <span className="list-icon">📋</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Usage */}
            <div className="content-section">
              <h2 className="section-title">{currentContent.usage.title}</h2>
              <ul className="content-list">
                {currentContent.usage.items.map((item, index) => (
                  <li key={index} className="list-item">
                    <span className="list-icon">🔧</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Security */}
            <div className="content-section">
              <h2 className="section-title">{currentContent.security.title}</h2>
              <ul className="content-list">
                {currentContent.security.items.map((item, index) => (
                  <li key={index} className="list-item">
                    <span className="list-icon">🛡️</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="content-section contact-section">
              <h2 className="section-title">{currentContent.contact.title}</h2>
              <p className="content-text">{currentContent.contact.content}</p>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <span className="contact-text">{currentContent.contact.email}</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span className="contact-text">{currentContent.contact.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
