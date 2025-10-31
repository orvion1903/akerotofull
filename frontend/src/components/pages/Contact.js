import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Contact.css';

const Contact = () => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || '';
      const response = await fetch(`${backendUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        alert(language === 'tr' ? 'Mesajınız başarıyla gönderildi!' : 'Your message has been sent successfully!');
      } else {
        setSubmitStatus('error');
        alert(language === 'tr' ? 'Bir hata oluştu. Lütfen tekrar deneyin.' : 'An error occurred. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      alert(language === 'tr' ? 'Bir hata oluştu. Lütfen tekrar deneyin.' : 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const content = {
    tr: {
      hero: {
        title: 'İletişim',
        subtitle: 'Bizimle İletişime Geçin'
      },
      info: {
        title: 'İletişim Bilgileri',
        subtitle: 'Size nasıl yardımcı olabiliriz?',
        address: {
          title: 'Adres',
          content: 'Maltepe mah. Davutpaşa Cad. Yıldız Sok. İleri Sanayi Sitesi No:2M Zeytinburnu / Topkapı / İSTANBUL'
        },
        phone: {
          title: 'Telefon',
          content: '0212 481 03 19'
        },
        mobile: {
          title: 'Cep',
          content: '0532 315 61 00'
        },
        fax: {
          title: 'Fax',
          content: '0212 481 02 17'
        },
        whatsapp: {
          title: 'WhatsApp',
          content: '05323156100'
        },
        email: {
          title: 'E-posta',
          content: 'info@akerotomotiv.com'
        },
        hours: {
          title: 'Çalışma Saatleri',
          content: 'Pazartesi - Cumartesi: 08:00 - 18:00\nPazar: Kapalı'
        }
      },
      form: {
        title: 'Bize Mesaj Gönderin',
        subtitle: 'Sorularınız için bizimle iletişime geçin',
        fields: {
          name: 'Ad Soyad',
          email: 'E-posta',
          phone: 'Telefon',
          subject: 'Konu',
          message: 'Mesaj',
          submit: 'Mesaj Gönder'
        },
        placeholders: {
          name: 'Adınızı ve soyadınızı girin',
          email: 'E-posta adresinizi girin',
          phone: 'Telefon numaranızı girin',
          subject: 'Mesaj konusunu seçin',
          message: 'Mesajınızı yazın...'
        }
      },
      map: {
        title: 'Konumumuz',
        subtitle: 'Bizi ziyaret edin'
      },
    },
    en: {
      hero: {
        title: 'Contact',
        subtitle: 'Get in Touch with Us'
      },
      info: {
        title: 'Contact Information',
        subtitle: 'How can we help you?',
        address: {
          title: 'Address',
          content: 'Maltepe mah. Davutpaşa Cad. Yıldız Sok. İleri Sanayi Sitesi No:2M Zeytinburnu / Topkapı / İSTANBUL'
        },
        phone: {
          title: 'Phone',
          content: '0212 481 03 19'
        },
        mobile: {
          title: 'Mobile',
          content: '0532 315 61 00'
        },
        fax: {
          title: 'Fax',
          content: '0212 481 02 17'
        },
        whatsapp: {
          title: 'WhatsApp',
          content: '05323156100'
        },
        email: {
          title: 'Email',
          content: 'info@akerotomotiv.com'
        },
        hours: {
          title: 'Working Hours',
          content: 'Monday - Saturday: 08:00 - 18:00\nSunday: Closed'
        }
      },
      form: {
        title: 'Send us a Message',
        subtitle: 'Contact us for your questions',
        fields: {
          name: 'Full Name',
          email: 'Email',
          phone: 'Phone',
          subject: 'Subject',
          message: 'Message',
          submit: 'Send Message'
        },
        placeholders: {
          name: 'Enter your full name',
          email: 'Enter your email address',
          phone: 'Enter your phone number',
          subject: 'Select message subject',
          message: 'Write your message...'
        }
      },
      map: {
        title: 'Our Location',
        subtitle: 'Visit us'
      },
    }
  };

  const currentContent = content[language];

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{currentContent.hero.title}</h1>
            <p className="hero-subtitle">{currentContent.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section contact-content">
        <div className="container">
          <div className="row">
            {/* Contact Info */}
            <div className="col-6">
              <div className="contact-info">
                <h2 className="info-title">{currentContent.info.title}</h2>
                <p className="info-subtitle">{currentContent.info.subtitle}</p>
                
                <div className="info-items">
                  <div className="info-item">
                    <div className="info-icon">📍</div>
                    <div className="info-content">
                      <h3 className="info-item-title">{currentContent.info.address.title}</h3>
                      <p className="info-item-text">{currentContent.info.address.content}</p>
                    </div>
                  </div>
                  
                  <div className="info-item">
                    <div className="info-icon">📞</div>
                    <div className="info-content">
                      <h3 className="info-item-title">{currentContent.info.phone.title}</h3>
                      <p className="info-item-text">{currentContent.info.phone.content}</p>
                    </div>
                  </div>
                  
                  <div className="info-item">
                    <div className="info-icon">✉️</div>
                    <div className="info-content">
                      <h3 className="info-item-title">{currentContent.info.email.title}</h3>
                      <p className="info-item-text">{currentContent.info.email.content}</p>
                    </div>
                  </div>
                  
                  <div className="info-item">
                    <div className="info-icon">🕒</div>
                    <div className="info-content">
                      <h3 className="info-item-title">{currentContent.info.hours.title}</h3>
                      <p className="info-item-text" style={{ whiteSpace: 'pre-line' }}>
                        {currentContent.info.hours.content}
                      </p>
                    </div>
                  </div>
                  
                  <div className="info-item whatsapp-item">
                    <div className="info-icon">📱</div>
                    <div className="info-content">
                      <h3 className="info-item-title">WhatsApp</h3>
                      <p className="info-item-text">Hızlı iletişim için WhatsApp</p>
                      <a 
                        href="https://wa.me/905323156100?text=" 
                        className="btn btn-whatsapp"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="whatsapp-icon">💬</span>
                        WhatsApp'ta Yaz
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Contact Form */}
            <div className="col-6">
              <div className="contact-form">
                <h2 className="form-title">{currentContent.form.title}</h2>
                <p className="form-subtitle">{currentContent.form.subtitle}</p>
                
                <form onSubmit={handleSubmit} className="form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      {currentContent.form.fields.name}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={currentContent.form.placeholders.name}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      {currentContent.form.fields.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={currentContent.form.placeholders.email}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      {currentContent.form.fields.phone}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder={currentContent.form.placeholders.phone}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      {currentContent.form.fields.subject}
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      <option value="">{currentContent.form.placeholders.subject}</option>
                      <option value="service">{language === 'tr' ? 'Hizmet Sorgusu' : 'Service Inquiry'}</option>
                      <option value="repair">{language === 'tr' ? 'Onarım Talebi' : 'Repair Request'}</option>
                      <option value="parts">{language === 'tr' ? 'Yedek Parça' : 'Spare Parts'}</option>
                      <option value="other">{language === 'tr' ? 'Diğer' : 'Other'}</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      {currentContent.form.fields.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={currentContent.form.placeholders.message}
                      className="form-textarea"
                      rows="5"
                      required
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary btn-lg form-submit">
                    {currentContent.form.fields.submit}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section map-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.map.title}</h2>
            <p className="section-subtitle">{currentContent.map.subtitle}</p>
          </div>
          <div className="map-container">
            <div className="map-wrapper">
              <iframe
                src="https://www.google.com/maps/d/u/0/embed?mid=1gY1hPszb1HPAOYf2pKjzGomJa_E&ehbc=2E312F&ll=41.022650000000034%2C28.90738999999998&z=17"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AKER OTOMOTİV Konum"
              ></iframe>
              <div className="map-overlay">
                <a 
                  href="https://www.google.com/maps/d/u/0/viewer?mid=1gY1hPszb1HPAOYf2pKjzGomJa_E&femb=1&ll=41.022650000000034%2C28.90738999999998&z=17" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary map-link"
                >
                  <span className="map-link-icon">📍</span>
                  {language === 'tr' ? 'Google Maps\'te Aç' : 'Open in Google Maps'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
