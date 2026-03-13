import "./App.css";
import photo from "./assets/enes.jpeg";
function App() {
  return (
    <div className="page">
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <nav className="navbar">
        <div className="logo">ENES BAĞCI</div>
        <div className="nav-links">
          <a href="#projects">Projeler</a>
          <a href="#about">Hakkımda</a>
          <a href="#contact">İletişim</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <span className="badge">Full Stack Developer</span>
          <h1>
            Modern, hızlı ve güven veren
            <span> dijital ürünler geliştiriyorum.</span>
          </h1>
          <p>
            Mobil uygulamalar, backend sistemleri ve yönetim panelleri
            geliştiriyorum. Kod yazarken sadece çalışan bir yapı değil; aynı
            zamanda premium görünen, temiz ve güven veren bir ürün deneyimi
            oluşturmaya odaklanıyorum.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">Projelerime Bak</a>
            <a href="#contact" className="btn btn-secondary">Benimle İletişime Geç</a>
          </div>

          <div className="stats">
            <div className="stat-card">
              <h3>Mobile</h3>
              <p>Flutter odaklı ürün geliştirme</p>
            </div>
            <div className="stat-card">
              <h3>Backend</h3>
              <p>API, veri ve servis mimarisi</p>
            </div>
            <div className="stat-card">
              <h3>UI</h3>
              <p>Premium ve sade arayüz yaklaşımı</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-card">
            <p className="profile-label">Developer Profile</p>
            <h2>Enes Bağcı</h2>
            <img
  src={photo}
  className="profile-photo"
  alt="Enes Bagci"
/>

            <div className="mini-card">
              <h4>Mobil Uygulamalar</h4>
              <p>Flutter ile kullanıcı deneyimi güçlü, modern ve hızlı arayüzler.</p>
            </div>

            <div className="mini-card">
              <h4>Backend Sistemleri</h4>
              <p>.NET, API geliştirme, veri yapıları ve ölçeklenebilir servis mantığı.</p>
            </div>

            <div className="socials">
              <a href="https://github.com/enesbgci81-hub" target="_blank">GitHub</a>
              <a href="https://linkedin.com/in/enesbagci" target="_blank">LinkedIn</a>
              <a href="mailto:enesbgci81@gmail.com">Mail</a>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <p className="section-label">PROJELER</p>
        <h2>Öne çıkan çalışmalar</h2>
        <p className="section-text">
          Mobil, backend ve panel tarafında geliştirdiğim ürün yaklaşımını gösteren örnek çalışmalar.
        </p>

        <div className="project-grid">
          <div className="project-card">
            <h3>Buum-e</h3>
            <p>
              Konum bazlı kampanya ve keşif deneyimi sunan mobil ürün.
              Kullanıcıların şehirlerine göre içerik görmesini hedefleyen yapı.
            </p>
            <div className="tags">
              <span>Flutter</span>
              <span>.NET</span>
              <span>PostgreSQL</span>
            </div>
          </div>

          <div className="project-card">
            <h3>Flutter Backend Demo</h3>
            <p>
              Mobil uygulama ile backend API akışını birlikte gösteren demo proje.
              Temiz yapı, API entegrasyonu ve ürün mantığı odaklı.
            </p>
            <div className="tags">
              <span>Flutter</span>
              <span>REST API</span>
              <span>Backend</span>
            </div>
          </div>

          <div className="project-card">
            <h3>Dashboard Panel</h3>
            <p>
              İşletme, kampanya ve yönetim akışlarını kontrol etmek için geliştirilen
              sade ve hızlı yönetim paneli yaklaşımı.
            </p>
            <div className="tags">
              <span>Admin Panel</span>
              <span>Management</span>
              <span>Web</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section two-col">
        <div className="info-card">
          <p className="section-label">HAKKIMDA</p>
          <h2>Kodun yanında ürünü de düşünüyorum</h2>
          <p className="section-text">
            Yazılım geliştirme tarafında hem mobil hem backend alanında çalışan bir geliştiriciyim.
            Ürün geliştirirken yalnızca çalışan bir sistem kurmakla kalmayıp, performans,
            sadelik ve kullanıcı güveni tarafını da önemserim.
          </p>
        </div>

        <div className="info-card">
          <p className="section-label">TEKNOLOJİLER</p>
          <h2>Kullandığım araçlar</h2>
          <div className="tags big-tags">
            <span>Flutter</span>
            <span>.NET</span>
            <span>C#</span>
            <span>PostgreSQL</span>
            <span>REST API</span>
            <span>Firebase</span>
            <span>Git</span>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="contact-box">
          <p className="section-label">İLETİŞİM</p>
          <h2>Bir proje konuşalım</h2>
          <p className="section-text">
            Yeni bir proje, freelance iş ya da iş birliği için benimle iletişime geçebilirsin.
          </p>

          <div className="contact-list">
            <div>enesbgci81@gmail.com</div>
            <div>github.com/enesbgci81-hub</div>
            <div>linkedin.com/in/enesbagci</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;