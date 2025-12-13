import './Portfolio.css';

const Portfolio = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            category: 'Web Development',
            description: 'Platform e-commerce modern dengan fitur lengkap dan user experience yang optimal.',
            color: 'hsl(220, 70%, 60%)',
        },
        {
            title: 'Mobile Banking App',
            category: 'Mobile App',
            description: 'Aplikasi mobile banking yang aman, cepat, dan mudah digunakan.',
            color: 'hsl(280, 60%, 60%)',
        },
        {
            title: 'Brand Identity',
            category: 'Design',
            description: 'Identitas brand yang kuat dan memorable untuk startup teknologi.',
            color: 'hsl(340, 80%, 60%)',
        },
        {
            title: 'CRM System',
            category: 'Software',
            description: 'Sistem CRM terintegrasi untuk meningkatkan efisiensi sales dan customer service.',
            color: 'hsl(160, 60%, 50%)',
        },
    ];

    return (
        <section id="portfolio" className="section portfolio">
            <div className="container">
                <h2 className="section-title">Portfolio</h2>
                <p className="section-subtitle">
                    Beberapa proyek yang telah kami kerjakan dengan hasil yang memuaskan
                </p>

                <div className="portfolio-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="portfolio-card">
                            <div
                                className="portfolio-image"
                                style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}dd)` }}
                            >
                                <div className="portfolio-overlay">
                                    <span className="portfolio-category">{project.category}</span>
                                </div>
                            </div>
                            <div className="portfolio-content">
                                <h3 className="portfolio-title">{project.title}</h3>
                                <p className="portfolio-description">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
