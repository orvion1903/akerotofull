import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './TermsOfUse.css';

const TermsOfUse = () => {
  const { language } = useLanguage();

  const content = {
    tr: {
      hero: {
        title: 'Kullanım Şartları',
        subtitle: 'Web Sitemizi Kullanım Koşulları'
      },
      intro: {
        title: 'Genel Koşullar',
        content: 'Aker Otomotiv web sitesini kullanarak, aşağıdaki şartları kabul etmiş sayılırsınız:'
      },
      terms: [
        {
          title: 'Hizmet Kullanımı',
          content: 'Site üzerinden sunulan bilgiler ve hizmetler yalnızca bilgilendirme ve randevu amaçlıdır.',
          icon: '🔧'
        },
        {
          title: 'Sorumluluk Reddi',
          content: 'Siteyi kullanmanızdan kaynaklanan doğrudan veya dolaylı zararlar için Aker Otomotiv sorumluluk kabul etmez.',
          icon: '⚠️'
        },
        {
          title: 'İçerik Kullanımı',
          content: 'Site içeriği (metin, görsel, logo, tasarım) Aker Otomotiv\'e aittir ve izinsiz kullanılamaz.',
          icon: '©️'
        },
        {
          title: 'Randevu Formu',
          content: 'Form aracılığıyla gönderilen bilgiler yalnızca randevu işlemleri ve iletişim amaçlı kullanılacaktır.',
          icon: '📝'
        },
        {
          title: 'Değişiklikler',
          content: 'Aker Otomotiv, bu şartlar ve gizlilik politikasını önceden bildirimde bulunmaksızın güncelleyebilir.',
          icon: '🔄'
        }
      ],
      contact: {
        title: 'İletişim',
        content: 'Kullanım şartları hakkında sorularınız için bizimle iletişime geçebilirsiniz.',
        email: 'info@akerotomotiv.com',
        phone: '+90 (212) 123 45 67'
      }
    },
    en: {
      hero: {
        title: 'Terms of Use',
        subtitle: 'Conditions for Using Our Website'
      },
      intro: {
        title: 'General Conditions',
        content: 'By using the Aker Otomotiv website, you are deemed to have accepted the following terms:'
      },
      terms: [
        {
          title: 'Service Usage',
          content: 'Information and services provided through the site are for information and appointment purposes only.',
          icon: '🔧'
        },
        {
          title: 'Disclaimer',
          content: 'Aker Otomotiv does not accept responsibility for direct or indirect damages arising from your use of the site.',
          icon: '⚠️'
        },
        {
          title: 'Content Usage',
          content: 'Site content (text, images, logo, design) belongs to Aker Otomotiv and cannot be used without permission.',
          icon: '©️'
        },
        {
          title: 'Appointment Form',
          content: 'Information sent through the form will only be used for appointment procedures and communication purposes.',
          icon: '📝'
        },
        {
          title: 'Changes',
          content: 'Aker Otomotiv may update these terms and privacy policy without prior notice.',
          icon: '🔄'
        }
      ],
      contact: {
        title: 'Contact',
        content: 'You can contact us for questions about the terms of use.',
        email: 'info@akerotomotiv.com',
        phone: '+90 (212) 123 45 67'
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="terms-of-use">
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
            <div className="content-section intro-section">
              <h2 className="section-title">{currentContent.intro.title}</h2>
              <p className="content-text">{currentContent.intro.content}</p>
            </div>

            {/* Terms */}
            <div className="terms-grid">
              {currentContent.terms.map((term, index) => (
                <div key={index} className="term-card">
                  <div className="term-header">
                    <div className="term-icon">{term.icon}</div>
                    <h3 className="term-title">{term.title}</h3>
                  </div>
                  <p className="term-content">{term.content}</p>
                </div>
              ))}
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

export default TermsOfUse;
