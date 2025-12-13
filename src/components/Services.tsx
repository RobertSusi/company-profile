import './Services.css';

const Services = () => {
    const services = [
        {
            icon: '💼',
            title: 'Konsultasi Bisnis',
            description: 'Strategi bisnis yang tepat untuk mengembangkan perusahaan Anda ke level berikutnya.',
        },
        {
            icon: '🎨',
            title: 'Desain Kreatif',
            description: 'Solusi desain yang menarik dan profesional untuk meningkatkan brand awareness.',
        },
        {
            icon: '💻',
            title: 'Pengembangan Digital',
            description: 'Aplikasi dan website modern yang user-friendly dan responsif untuk bisnis Anda.',
        },
        {
            icon: '📱',
            title: 'Digital Marketing',
            description: 'Strategi pemasaran digital yang efektif untuk menjangkau target audience Anda.',
        },
        {
            icon: '📊',
            title: 'Analisis Data',
            description: 'Insight mendalam dari data untuk pengambilan keputusan bisnis yang lebih baik.',
        },
        {
            icon: '🚀',
            title: 'Growth Strategy',
            description: 'Rencana pertumbuhan yang terukur untuk mencapai target bisnis Anda.',
        },
    ];

    return (
        <section id="services" className="section services">
            <div className="container">
                <h2 className="section-title">Layanan Kami</h2>
                <p className="section-subtitle">
                    Berbagai layanan profesional untuk mendukung kesuksesan bisnis Anda
                </p>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
