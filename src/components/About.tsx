import './About.css';

const About = () => {
    const stats = [
        { number: '10+', label: 'Tahun Pengalaman' },
        { number: '500+', label: 'Klien Puas' },
        { number: '1000+', label: 'Proyek Selesai' },
        { number: '50+', label: 'Tim Profesional' },
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2 className="section-title">Tentang Kami</h2>
                        <p className="about-description">
                            Kami adalah perusahaan yang berdedikasi untuk memberikan solusi bisnis terbaik bagi klien kami.
                            Dengan pengalaman lebih dari 10 tahun, kami telah membantu ratusan perusahaan mencapai tujuan mereka.
                        </p>
                        <p className="about-description">
                            Tim profesional kami siap memberikan layanan berkualitas tinggi dengan pendekatan yang inovatif
                            dan berorientasi pada hasil. Kepuasan klien adalah prioritas utama kami.
                        </p>
                    </div>

                    <div className="about-stats">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <div className="stat-number">{stat.number}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
