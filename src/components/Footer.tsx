import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        company: [
            { label: 'Tentang Kami', href: '#about' },
            { label: 'Layanan', href: '#services' },
            { label: 'Portfolio', href: '#portfolio' },
            { label: 'Kontak', href: '#contact' },
        ],
        social: [
            { label: 'LinkedIn', href: '#' },
            { label: 'Twitter', href: '#' },
            { label: 'Instagram', href: '#' },
            { label: 'Facebook', href: '#' },
        ],
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3 className="footer-logo">Company</h3>
                        <p className="footer-description">
                            Solusi bisnis terpercaya untuk mengembangkan perusahaan Anda ke level berikutnya.
                        </p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h4 className="footer-title">Perusahaan</h4>
                            <ul>
                                {footerLinks.company.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href}>{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-title">Sosial Media</h4>
                            <ul>
                                {footerLinks.social.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Company. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
