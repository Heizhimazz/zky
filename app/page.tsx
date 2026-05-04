'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeTag, setActiveTag] = useState('drama');
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('消息已发送！我会尽快回复你。');
    (e.target as HTMLFormElement).reset();
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach((el) => {
        const elementTop = (el as HTMLElement).getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight * 0.85) {
          (el as HTMLElement).classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {loading && (
        <div className="loading-screen">
          <div className="loading-content">
            <div className="loading-logo">Z</div>
            <div className="loading-text">郑凯义</div>
            <div className="loading-bar">
              <div className="loading-progress"></div>
            </div>
          </div>
        </div>
      )}
      <main className="page">
        <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
          <div className="logo"> Z </div>
          <div className="links">
            <span onClick={() => scrollToSection('hero')}>首页</span>
            <div className="dropdown">
              <span onClick={() => scrollToSection('works')}>作品</span>
              <div className="dropdown-content">
                <span onClick={() => scrollToSection('portrait')}>竖屏</span>
                <span onClick={() => scrollToSection('landscape')}>横屏</span>
                <span onClick={() => scrollToSection('ai-works')}>AI作品</span>
              </div>
            </div>
            <span onClick={() => scrollToSection('about')}>关于我</span>
            <span onClick={() => scrollToSection('contact')}>联系我</span>
          </div>
          <button className="mobile-menu-btn" onClick={() => toggleMobileMenu()}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <span onClick={() => { scrollToSection('hero'); toggleMobileMenu(); }}>首页</span>
        <span onClick={() => { scrollToSection('works'); toggleMobileMenu(); }}>作品</span>
        <div className="mobile-submenu">
          <span onClick={() => { scrollToSection('portrait'); toggleMobileMenu(); }}>竖屏</span>
          <span onClick={() => { scrollToSection('landscape'); toggleMobileMenu(); }}>横屏</span>
          <span onClick={() => { scrollToSection('ai-works'); toggleMobileMenu(); }}>AI作品</span>
        </div>
        <span onClick={() => { scrollToSection('about'); toggleMobileMenu(); }}>关于我</span>
        <span onClick={() => { scrollToSection('contact'); toggleMobileMenu(); }}>联系我</span>
      </div>

      <section id="hero" className="hero">
        <div className="heroText">
          <div className="tag">演员 / 编导 / 创作者</div>
          <h1> 郑凯义</h1>
        </div>

        <div className="heroCard floatingCard">
          <Image src="/c.jpg" alt="郑凯义" width={280} height={350} className="heroImage" />
          <p>正在从演员，进化成产品创造者。</p>
        </div>
      </section>

        <section id="skills" className="cards reveal">
        <div className="card">
          <b>🎬 表演能力</b>
          <p>持续拍摄短剧，训练镜头表达与角色理解。</p>
        </div>
        <div className="card">
          <b>🎭 剧组经验</b>
          <p>熟悉片场流程，理解导演、演员与内容之间的关系。</p>
        </div>
        <div className="card">
          <b>🤖 AI创作</b>
          <p>学习用AI辅助文案、分镜、产品与个人品牌。</p>
        </div>
        <div className="card">
          <b>🚀 产品探索</b>
          <p>从第一个网站开始，搭建自己的长期系统。</p>
        </div>
      </section>

      <section id="works" className="works reveal">
        <p className="small">MY WORKS</p>
        <h2>作品</h2>
        <p className="video-label" id="landscape">横屏</p>
        <div className="works-grid">
          <div className="work-card">
            <div className="work-image">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">🎬</span>
                  <p>横屏作品 1</p>
                </div>
              </div>
            </div>
          </div>
          <div className="work-card">
            <div className="work-image work-image-2">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">🎬</span>
                  <p>横屏作品 2</p>
                </div>
              </div>
            </div>
          </div>
          <div className="work-card">
            <div className="work-image work-image-3">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">🎬</span>
                  <p>横屏作品 3</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="video-label" id="portrait">竖屏</p>
        <div className="works-grid">
          <div className="work-card">
            <div className="work-image">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">📱</span>
                  <p>竖屏作品 1</p>
                </div>
              </div>
            </div>
          </div>
          <div className="work-card">
            <div className="work-image work-image-2">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">📱</span>
                  <p>竖屏作品 2</p>
                </div>
              </div>
            </div>
          </div>
          <div className="work-card">
            <div className="work-image work-image-3">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">📱</span>
                  <p>竖屏作品 3</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="video-label" id="ai-works">AI作品</p>
        <div className="works-grid">
          <div className="work-card">
            <div className="work-image">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">🤖</span>
                  <p>AI作品 1</p>
                </div>
              </div>
            </div>
          </div>
          <div className="work-card">
            <div className="work-image work-image-2">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">🤖</span>
                  <p>AI作品 2</p>
                </div>
              </div>
            </div>
          </div>
          <div className="work-card">
            <div className="work-image work-image-3">
              <div className="work-overlay">
                <div className="work-placeholder">
                  <span className="placeholder-icon">🤖</span>
                  <p>AI作品 3</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about reveal">
        <div className="about-content">
          <div className="about-text">
            <p className="small">ABOUT ME</p>
            <h2>关于我</h2>
            <div className="about-tags">
              <span className={activeTag === 'drama' ? 'active' : ''} onClick={() => setActiveTag('drama')}>短剧幕后</span>
              <span className={activeTag === 'role' ? 'active' : ''} onClick={() => setActiveTag('role')}>角色理解</span>
              <span className={activeTag === 'business' ? 'active' : ''} onClick={() => setActiveTag('business')}>创业想法</span>
            </div>
            <div className="about-content-area">
              {activeTag === 'drama' && (
                <p>从剧本构思到镜头呈现，每一步都是对故事的深度挖掘。我热爱在幕后探索故事的无限可能。</p>
              )}
              {activeTag === 'role' && (
                <p>每个角色都是一面镜子，映照出人性的复杂与美好。我相信表演是与角色灵魂的对话。</p>
              )}
              {activeTag === 'business' && (
                <p>将艺术与商业结合，探索创作者的可持续发展之路。用产品思维打造有价值的内容。</p>
              )}
            </div>
          </div>
          <div className="about-image">
            <Image src="/b.jpg" alt="郑凯义" width={400} height={300} className="about-photo" />
          </div>
        </div>
      </section>

      <section id="contact" className="contact reveal">
        <p className="small">CONTACT</p>
        <h2>联系我</h2>
        <form className="contact-form" onSubmit={(e) => handleSubmit(e)}>
          <input type="text" placeholder="你的名字" name="name" required />
          <input type="email" placeholder="电子邮箱" name="email" required />
          <textarea placeholder="留言内容" name="message" rows={5} required></textarea>
          <button type="submit" className="primary">发送消息</button>
        </form>
        <div className="social-links">
          <a href="https://v.douyin.com/krNuRPkqQT0/" className="social-link" target="_blank" rel="noopener noreferrer">抖音</a>
          <a href="https://www.xiaohongshu.com/user/profile/xxxx" className="social-link" target="_blank" rel="noopener noreferrer">小红书</a>
        </div>
      </section>

      <section className="cta reveal">
        <h2>谨以本片献给每一位努力生活的人</h2>
        <p className="cta-subtitle">This film is dedicated to everyone who lives with dedication</p>
        <button onClick={() => scrollToSection('contact')}>继续往前</button>
      </section>

      <footer>郑凯义 © 2026 ｜ 演员 / 创作者</footer>
      <style>{`
        .page {
  min-height: 100vh;
  background: #ffffff;
  color: #555555;
  font-family: "Times New Roman", "Songti SC", "SimSun", serif;
  padding: 28px;
}

.loading-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeOut 0.5s ease-out 1s forwards;
}

@keyframes fadeOut {
  to {
    opacity: 0;
    pointer-events: none;
  }
}

.loading-content {
  text-align: center;
}

.loading-logo {
  font-size: 72px;
  font-weight: 500;
  letter-spacing: 12px;
  color: #555555;
  animation: bounce 1s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.loading-text {
  margin-top: 24px;
  font-size: 24px;
  letter-spacing: 8px;
  color: #777777;
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.loading-bar {
  width: 200px;
  height: 2px;
  background: #eeeeee;
  margin: 32px auto 0;
  overflow: hidden;
}

.loading-progress {
  height: 100%;
  background: #555555;
  animation: loadingProgress 1.5s ease-out forwards;
}

@keyframes loadingProgress {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease-out;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

.nav {
  height: 64px;
  background: #ffffff;
  color: #666666;
  border-bottom: 1px solid #dddddd;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 28px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: all 0.3s ease;
}

.nav.scrolled {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
}

.logo {
  position: absolute;
  left: 28px;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: 8px;
  color: #555555;
}

.links {
  display: flex;
  gap: 32px;
  font-size: 15px;
  color: #777777;
}

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  background: #ffffff;
  min-width: 100px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  top: 100%;
  left: 0;
  z-index: 101;
}

.dropdown:hover .dropdown-content {
  display: block;
}

.dropdown-content span {
  display: block;
  padding: 10px 16px;
  font-size: 14px;
  cursor: pointer;
}

.dropdown-content span:hover {
  background: #f5f5f5;
}

.mobile-submenu {
  padding-left: 20px;
}

.mobile-submenu span {
  display: block;
  padding: 8px 0;
  font-size: 14px;
  opacity: 0.8;
}

button {
  border: 1px solid #999999;
  border-radius: 0;
  padding: 10px 22px;
  background: #ffffff;
  color: #555555;
  font-family: inherit;
  letter-spacing: 2px;
}

.cta-bar {
  display: flex;
  justify-content: center;
  gap: 24px;
  padding: 32px 40px;
  background: #fafafa;
  border-bottom: 1px solid #eeeeee;
}

.cta-bar button {
  min-width: 140px;
}

.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  padding: 60px 40px;
  max-width: 1000px;
  margin: 0 auto;
  background: #ffffff;
}

.heroText {
  text-align: left;
}

.heroCard {
  margin-left: 0;
}

.tag {
  color: #777777;
  border: 1px solid #cccccc;
  padding: 8px 16px;
  display: inline-block;
  margin-bottom: 8px;
  letter-spacing: 4px;
  font-size: 13px;
}

h1 {
  font-size: 56px;
  font-weight: 400;
  letter-spacing: 6px;
  color: #555555;
  margin: 0;
}

.hero p {
  font-size: 18px;
  line-height: 1.8;
  color: #777777;
  margin: 0;
}

.heroCard {
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

p {
  color: #777777;
  line-height: 1.9;
  letter-spacing: 1px;
}

.heroCard {
  background: #ffffff;
  border: none;
  box-shadow: none;
  padding: 0;
}

.heroCard p {
  text-align: center;
  margin-top: 18px;
  color: #777777;
  letter-spacing: 2px;
}

.avatar {
  width: 100%;
  overflow: hidden;
}

.avatar img,
.heroImage {
  width: 140px;
  height: auto;
  object-fit: cover;
  border-radius: 0;
  display: block;
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  padding: 40px;
  background: #ffffff;
}

.card {
  background: #fafafa;
  border: none;
  color: #555555;
  padding: 28px;
  border-radius: 4px;
}

.card b {
  color: #555555;
  font-weight: 600;
  letter-spacing: 2px;
}

.card p {
  color: #777777;
}

.dark {
  background: #fafafa;
  color: #444444;
  padding: 80px 40px;
  text-align: center;
}

.small {
  color: #888888;
  letter-spacing: 6px;
}

.dark h2,
.cta h2 {
  color: #555555;
  font-weight: 400;
  letter-spacing: 6px;
}

.row div {
  background: #ffffff;
  border: 1px solid #dddddd;
  color: #666666;
  padding: 26px;
}

.cta {
  text-align: center;
  padding: 100px 20px;
  background: #f5f5f5;
}

.cta h2 {
  font-size: 28px;
  font-weight: 400;
  letter-spacing: 4px;
  color: #555555;
  margin-bottom: 20px;
}

.cta-subtitle {
  font-size: 14px;
  letter-spacing: 2px;
  color: #999999;
  font-style: italic;
  margin-bottom: 40px;
}

.cta button {
  margin-top: 20px;
}

footer {
  border-top: 1px solid #dddddd;
  text-align: center;
  color: #888888;
  padding: 40px;
  letter-spacing: 2px;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  background: transparent;
  border: none;
  padding: 8px;
}

.mobile-menu-btn span {
  width: 24px;
  height: 1px;
  background: #555555;
  transition: all 0.3s ease;
}

.mobile-menu {
  display: none;
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  background: #ffffff;
  flex-direction: column;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.mobile-menu.active {
  display: flex;
}

.mobile-menu span {
  padding: 16px;
  border-bottom: 1px solid #eeeeee;
  cursor: pointer;
  transition: color 0.3s ease;
}

.mobile-menu span:hover {
  color: #333333;
}

.works {
  background: #f8f8f8;
  padding: 80px 40px;
  text-align: center;
}

.video-label {
  margin-top: 48px;
  margin-bottom: 0;
  font-size: 13px;
  color: #666666;
  letter-spacing: 8px;
  font-weight: 300;
  text-transform: uppercase;
  position: relative;
  padding-bottom: 12px;
  text-align: center;
}

.video-label::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 1px;
  background: linear-gradient(to right, #555555, transparent);
}

.works-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  margin-top: 40px;
}

.work-card {
  background: #ffffff;
  border: 1px solid #dddddd;
  overflow: hidden;
  transition: all 0.3s ease;
}

.work-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
}

.work-image {
  height: 200px;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  position: relative;
  overflow: hidden;
}

.work-image-2 {
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
}

.work-image-3 {
  background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
}

.work-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
  transition: opacity 0.3s ease;
}

.work-card:hover .work-overlay {
  opacity: 1;
}

.work-placeholder {
  text-align: center;
  color: #ffffff;
}

.placeholder-icon {
  font-size: 32px;
  display: block;
  margin-bottom: 8px;
}

.work-placeholder p {
  color: #ffffff;
  margin: 0;
  font-size: 14px;
  letter-spacing: 2px;
}

.play-icon {
  width: 50px;
  height: 50px;
  border: 2px solid #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 18px;
  padding-left: 5px;
}

.work-card h3 {
  padding: 20px 20px 8px;
  margin: 0;
  color: #555555;
  font-weight: 500;
}

.work-card p {
  padding: 0 20px 20px;
  margin: 0;
  color: #888888;
  font-size: 14px;
}

.about {
  padding: 80px 40px;
  background: #ffffff;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.about-text p {
  margin-bottom: 20px;
}

.stats {
  display: flex;
  gap: 40px;
  margin-top: 40px;
}

.stats div {
  text-align: center;
}

.stat-num {
  display: block;
  font-size: 36px;
  font-weight: 600;
  color: #555555;
}

.stat-label {
  display: block;
  color: #888888;
  font-size: 14px;
  margin-top: 8px;
}

.about-tags {
  display: flex;
  gap: 16px;
  margin-top: 32px;
  flex-wrap: wrap;
}

.about-tags span {
  padding: 8px 16px;
  border: 1px solid #cccccc;
  color: #777777;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.about-tags span:hover {
  background: #f5f5f5;
}

.about-tags span.active {
  background: #555555;
  color: #ffffff;
  border-color: #555555;
}

.about-content-area {
  margin-top: 24px;
  padding: 20px;
  background: #fafafa;
  border-radius: 4px;
}

.about-content-area p {
  margin: 0;
  color: #666666;
  line-height: 1.8;
}

.about-image {
  height: 300px;
}

.about-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  border-radius: 4px;
}

.contact {
  padding: 80px 40px;
  text-align: center;
}

.contact-form {
  max-width: 500px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.contact-form input,
.contact-form textarea {
  padding: 16px;
  border: 1px solid #dddddd;
  border-radius: 0;
  font-family: inherit;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: #555555;
}

.contact-form textarea {
  resize: vertical;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 40px;
}

.social-link {
  padding: 12px 24px;
  border: 1px solid #dddddd;
  text-decoration: none;
  color: #555555;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: #555555;
  color: #ffffff;
  border-color: #555555;
}

.floatingCard {
  animation: float 6s ease-in-out infinite;
}

.floatingCard img {
  width: 100%;
  height: auto;
  display: block;
  max-width: none;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.card {
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  border-color: #e8e8e8;
}

button {
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

button:hover {
  background: #555555;
  color: #ffffff;
  border-color: #555555;
}

button.primary {
  background: #555555;
  color: #ffffff;
  border-color: #555555;
}

button.primary:hover {
  background: #333333;
  border-color: #333333;
}

button.ghost {
  background: transparent;
  color: #555555;
}

button.ghost:hover {
  background: #555555;
  color: #ffffff;
}

.heroImage {
  transition: transform 0.6s ease;
}

.heroCard:hover .heroImage {
  transform: scale(1.05);
}

.links span {
  cursor: pointer;
  transition: color 0.3s ease;
  position: relative;
}

.links span:hover {
  color: #333333;
}

.links span::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: #555555;
  transition: width 0.3s ease;
}

.links span:hover::after {
  width: 100%;
}

.row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.row div {
  transition: all 0.3s ease;
  cursor: pointer;
}

.row div:hover {
  background: #555555;
  color: #ffffff;
  border-color: #555555;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 100px 20px 60px;
    gap: 32px;
  }

  .heroText {
    text-align: center;
    padding-right: 0;
  }

  h1 {
    font-size: 42px;
    letter-spacing: 6px;
  }

  .tag {
    font-size: 12px;
    padding: 8px 16px;
    margin-bottom: 24px;
  }

  .hero p {
    font-size: 16px;
  }

  .heroCard {
    margin-top: 32px;
  }

  .cards {
    grid-template-columns: 1fr;
    padding: 20px 0;
  }

  .links {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }

  .follow-btn {
    display: none;
  }

  .works-grid {
    grid-template-columns: 1fr;
  }

  .about-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .stats {
    justify-content: center;
  }

  .contact {
    padding: 60px 20px;
  }

  .social-links {
    flex-wrap: wrap;
  }

  .cta-bar {
    padding: 24px 20px;
    gap: 16px;
  }

  .cta-bar button {
    min-width: 120px;
    padding: 10px 16px;
  }
}
      `}</style>
    </main>
    </>
  );
}