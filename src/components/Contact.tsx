import { useState, type FormEvent } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        alert('Terima kasih! Pesan Anda telah terkirim.');
        setFormData({ name: '', email: '', message: '' });
    };

    const contactInfo = [
        {
            icon: '📧',
            title: 'Email',
            value: 'info@company.com',
            link: 'mailto:info@company.com',
        },
        {
            icon: '📱',
            title: 'Telepon',
            value: '+62 812-3456-7890',
            link: 'tel:+6281234567890',
        },
        {
            icon: '📍',
            title: 'Alamat',
            value: 'Jakarta, Indonesia',
            link: '#',
        },
    ];

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <h2 className="section-title">Hubungi Kami</h2>
                <p className="section-subtitle">
                    Siap membantu mewujudkan visi bisnis Anda. Mari berdiskusi!
                </p>

                <div className="contact-content">
                    <div className="contact-info">
                        {contactInfo.map((info, index) => (
                            <a key={index} href={info.link} className="contact-info-card">
                                <div className="contact-info-icon">{info.icon}</div>
                                <div className="contact-info-text">
                                    <div className="contact-info-title">{info.title}</div>
                                    <div className="contact-info-value">{info.value}</div>
                                </div>
                            </a>
                        ))}
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Nama</label>
                            <input
                                type="text"
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                placeholder="Nama Anda"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                placeholder="email@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Pesan</label>
                            <textarea
                                id="message"
                                rows={5}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                                placeholder="Tulis pesan Anda di sini..."
                            />
                        </div>

                        <button type="submit" className="btn btn-primary">
                            Kirim Pesan
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
