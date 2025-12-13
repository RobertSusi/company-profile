import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="hero-gradient"></div>
                <div className="hero-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title fade-in">
                        Solusi Bisnis <br />
                        <span className="gradient-text">Terpercaya</span> untuk Anda
                    </h1>
                    <p className="hero-subtitle fade-in">
                        Kami hadir untuk membantu mengembangkan bisnis Anda dengan layanan profesional dan inovatif
                    </p>
                    <div className="hero-buttons fade-in">
                        <a href="#contact" className="btn btn-primary">
                            Hubungi Kami
                        </a>
                        <a href="#services" className="btn btn-secondary">
                            Lihat Layanan
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
