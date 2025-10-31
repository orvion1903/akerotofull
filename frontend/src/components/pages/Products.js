import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Products.css';

const Products = () => {
  const { language } = useLanguage();

  const content = {
    tr: {
      hero: {
        title: 'Ürünlerimiz',
        subtitle: 'Kaliteli Yedek Parça ve Aksesuarlar'
      },
      categories: {
        title: 'Ürün Kategorileri',
        subtitle: 'Araçlarınız için ihtiyacınız olan tüm parçalar',
        items: [
          {
            icon: '🔧',
            title: 'Motor Parçaları',
            description: 'Motor yağı, filtreler, bujiler ve tüm motor aksamları',
            products: ['Motor Yağı', 'Yağ Filtresi', 'Hava Filtresi', 'Buji', 'Motor Takozu']
          },
          {
            icon: '🛞',
            title: 'Fren Sistemi',
            description: 'Fren balata, disk, kaliper ve fren hidroliği',
            products: ['Fren Balata', 'Fren Disk', 'Fren Kaliper', 'Fren Hidroliği', 'Fren Hortumu']
          },
          {
            icon: '⚡',
            title: 'Elektrik Parçaları',
            description: 'Alternatör, marş motoru, akü ve elektrik aksamları',
            products: ['Alternatör', 'Marş Motoru', 'Akü', 'Buji Kablosu', 'Sigorta']
          },
          {
            icon: '🌡️',
            title: 'Klima Sistemi',
            description: 'Klima kompresörü, kondenser ve klima aksamları',
            products: ['Klima Kompresörü', 'Kondenser', 'Klima Filtresi', 'Klima Gazı', 'Klima Hortumu']
          },
          {
            icon: '🚗',
            title: 'Gövde Parçaları',
            description: 'Kapı, kaput, tampon ve gövde aksamları',
            products: ['Kapı', 'Kaput', 'Tampon', 'Çamurluk', 'Ayna']
          },
          {
            icon: '💺',
            title: 'İç Donanım',
            description: 'Koltuk, döşeme, panel ve iç donanım parçaları',
            products: ['Koltuk', 'Döşeme', 'Panel', 'Torpido', 'Konsol']
          }
        ]
      },
      brands: {
        title: 'Markalar',
        subtitle: 'Dünyaca ünlü markaların orijinal parçaları',
        items: [
          { name: 'Bosch', logo: '🔧' },
          { name: 'Valeo', logo: '⚡' },
          { name: 'Continental', logo: '🛞' },
          { name: 'Delphi', logo: '🔨' },
          { name: 'Denso', logo: '🌡️' },
          { name: 'Magneti Marelli', logo: '🚗' }
        ]
      },
      features: {
        title: 'Neden Bizim Ürünlerimiz?',
        subtitle: 'Kalite ve güvenilirlik garantisi',
        items: [
          {
            icon: '✅',
            title: 'Orijinal Kalite',
            description: 'Tüm ürünlerimiz orijinal kalite standartlarında'
          },
          {
            icon: '🛡️',
            title: 'Garanti',
            description: 'Tüm ürünlerimizde 2 yıl garanti'
          },
          {
            icon: '🚚',
            title: 'Hızlı Teslimat',
            description: 'Stoktan hızlı teslimat imkanı'
          },
          {
            icon: '💰',
            title: 'Uygun Fiyat',
            description: 'Rekabetçi fiyatlarla kaliteli ürünler'
          }
        ]
      },
      cta: {
        title: 'İhtiyacınız Olan Parçayı Bulun',
        subtitle: 'Uzman ekibimizle iletişime geçin ve size en uygun ürünü bulalım.',
        button: 'Ürün Sorgula'
      }
    },
    en: {
      hero: {
        title: 'Our Products',
        subtitle: 'Quality Spare Parts and Accessories'
      },
      categories: {
        title: 'Product Categories',
        subtitle: 'All the parts you need for your vehicles',
        items: [
          {
            icon: '🔧',
            title: 'Engine Parts',
            description: 'Engine oil, filters, spark plugs and all engine components',
            products: ['Engine Oil', 'Oil Filter', 'Air Filter', 'Spark Plug', 'Engine Mount']
          },
          {
            icon: '🛞',
            title: 'Brake System',
            description: 'Brake pads, discs, calipers and brake hydraulics',
            products: ['Brake Pads', 'Brake Disc', 'Brake Caliper', 'Brake Fluid', 'Brake Hose']
          },
          {
            icon: '⚡',
            title: 'Electrical Parts',
            description: 'Alternator, starter motor, battery and electrical components',
            products: ['Alternator', 'Starter Motor', 'Battery', 'Spark Plug Wire', 'Fuse']
          },
          {
            icon: '🌡️',
            title: 'Air Conditioning',
            description: 'AC compressor, condenser and air conditioning components',
            products: ['AC Compressor', 'Condenser', 'AC Filter', 'Refrigerant', 'AC Hose']
          },
          {
            icon: '🚗',
            title: 'Body Parts',
            description: 'Doors, hood, bumper and body components',
            products: ['Door', 'Hood', 'Bumper', 'Fender', 'Mirror']
          },
          {
            icon: '💺',
            title: 'Interior',
            description: 'Seats, upholstery, panels and interior parts',
            products: ['Seat', 'Upholstery', 'Panel', 'Dashboard', 'Console']
          }
        ]
      },
      brands: {
        title: 'Brands',
        subtitle: 'Original parts from world-renowned brands',
        items: [
          { name: 'Bosch', logo: '🔧' },
          { name: 'Valeo', logo: '⚡' },
          { name: 'Continental', logo: '🛞' },
          { name: 'Delphi', logo: '🔨' },
          { name: 'Denso', logo: '🌡️' },
          { name: 'Magneti Marelli', logo: '🚗' }
        ]
      },
      features: {
        title: 'Why Our Products?',
        subtitle: 'Quality and reliability guarantee',
        items: [
          {
            icon: '✅',
            title: 'Original Quality',
            description: 'All our products meet original quality standards'
          },
          {
            icon: '🛡️',
            title: 'Warranty',
            description: '2-year warranty on all our products'
          },
          {
            icon: '🚚',
            title: 'Fast Delivery',
            description: 'Fast delivery from stock'
          },
          {
            icon: '💰',
            title: 'Affordable Price',
            description: 'Quality products at competitive prices'
          }
        ]
      },
      cta: {
        title: 'Find the Part You Need',
        subtitle: 'Contact our expert team and let us find the most suitable product for you.',
        button: 'Inquire Product'
      }
    }
  };

  const currentContent = content[language];

  return (
    <div className="products">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{currentContent.hero.title}</h1>
            <p className="hero-subtitle">{currentContent.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.categories.title}</h2>
            <p className="section-subtitle">{currentContent.categories.subtitle}</p>
          </div>
          <div className="categories-grid">
            {currentContent.categories.items.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-header">
                  <div className="category-icon">
                    <span>{category.icon}</span>
                  </div>
                  <h3 className="category-title">{category.title}</h3>
                </div>
                <div className="category-body">
                  <p className="category-description">{category.description}</p>
                  <div className="category-products">
                    <h4 className="products-title">{language === 'tr' ? 'Popüler Ürünler:' : 'Popular Products:'}</h4>
                    <ul className="products-list">
                      {category.products.map((product, productIndex) => (
                        <li key={productIndex} className="product-item">
                          <span className="product-icon">•</span>
                          {product}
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

      {/* Brands Section */}
      <section className="section brands">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{currentContent.brands.title}</h2>
            <p className="section-subtitle">{currentContent.brands.subtitle}</p>
          </div>
          <div className="brands-grid">
            {currentContent.brands.items.map((brand, index) => (
              <div key={index} className="brand-card">
                <div className="brand-logo">
                  <span>{brand.logo}</span>
                </div>
                <h3 className="brand-name">{brand.name}</h3>
              </div>
            ))}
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
                <div className="feature-card">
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

export default Products;
