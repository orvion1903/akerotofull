import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import './Footer.css';

const Footer = () => {
  const { language } = useLanguage();

  const content = {
    tr: {
      company: {
        title: 'AKER OTOMOTİV',
        description: 'Profesyonel otomotiv hizmetleri ile araçlarınızın bakım ve onarım ihtiyaçlarını karşılıyoruz.',
        address: 'Maltepe mah. Davutpaşa Cad. Yıldız Sok. İleri Sanayi Sitesi No:2M Zeytinburnu / Topkapı / İSTANBUL',
        phone: '0212 481 03 19',
        mobile: '05323156100',
        whatsapp: '05323156100',
        email: 'info@akerotomotiv.com'
      },
      quickLinks: {
        title: 'Hızlı Linkler',
        home: 'Ana Sayfa',
        about: 'Hakkımızda',
        services: 'Hizmetler',
        products: 'Ürünler',
        contact: 'İletişim'
      },
      services: {
        title: 'Hizmetlerimiz',
        maintenance: 'Araç Bakımı',
        repair: 'Onarım Hizmetleri',
        parts: 'Yedek Parça',
        inspection: 'Muayene Hizmetleri'
      },
      copyright: '© 2024 AKER OTOMOTİV. Tüm hakları saklıdır.',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Şartları'
    },
    en: {
      company: {
        title: 'AKER OTOMOTİV',
        description: 'We meet the maintenance and repair needs of your vehicles with professional automotive services.',
        address: 'Maltepe mah. Davutpaşa Cad. Yıldız Sok. İleri Sanayi Sitesi No:2M Zeytinburnu / Topkapı / İSTANBUL',
        phone: '0212 481 03 19',
        mobile: '05323156100',
        whatsapp: '05323156100',
        email: 'info@akerotomotiv.com'
      },
      quickLinks: {
        title: 'Quick Links',
        home: 'Home',
        about: 'About',
        services: 'Services',
        products: 'Products',
        contact: 'Contact'
      },
      services: {
        title: 'Our Services',
        maintenance: 'Vehicle Maintenance',
        repair: 'Repair Services',
        parts: 'Spare Parts',
        inspection: 'Inspection Services'
      },
      copyright: '© 2024 AKER OTOMOTİV. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use'
    }
  };

  const currentContent = content[language];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <img 
                src="/aker-otomotiv-logo.png" 
                alt="AKER OTOMOTİV Logo" 
                className="footer-logo-image"
              />
            </div>
            <p className="company-description">
              {currentContent.company.description}
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon location-icon">📌</span>
                <span>{currentContent.company.address}</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon phone-icon">📞</span>
                <span>{currentContent.company.phone}</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon email-icon">✉️</span>
                <span>{currentContent.company.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-title">{currentContent.quickLinks.title}</h3>
            <ul className="footer-links">
              <li><Link to="/">{currentContent.quickLinks.home}</Link></li>
              <li><Link to="/about">{currentContent.quickLinks.about}</Link></li>
              <li><Link to="/services">{currentContent.quickLinks.services}</Link></li>
              <li><Link to="/products">{currentContent.quickLinks.products}</Link></li>
              <li><Link to="/contact">{currentContent.quickLinks.contact}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3 className="footer-title">{currentContent.services.title}</h3>
            <ul className="footer-links">
              <li><a href="#maintenance">{currentContent.services.maintenance}</a></li>
              <li><a href="#repair">{currentContent.services.repair}</a></li>
              <li><a href="#parts">{currentContent.services.parts}</a></li>
              <li><a href="#inspection">{currentContent.services.inspection}</a></li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">{currentContent.copyright}</p>
            <div className="footer-bottom-links">
              <Link to="/privacy-policy" className="footer-bottom-link">{currentContent.privacy}</Link>
              <span className="separator">|</span>
              <Link to="/terms-of-use" className="footer-bottom-link">{currentContent.terms}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
