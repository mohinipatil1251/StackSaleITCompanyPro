import { useState } from 'react';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const adminEmail = 'YOUR_ADMIN_EMAIL@gmail.com';

        const emailSubject = encodeURIComponent(
            formData.subject || `New Contact Message from ${formData.name}`
        );

        const emailBody = encodeURIComponent(
            `New Contact Form Message

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message:
${formData.message}`
        );

        window.location.href =
            `mailto:${adminEmail}?subject=${emailSubject}&body=${emailBody}`;

        setStatus(
            'Your email application has been opened with the message details.'
        );
    };

    return (
        <section className="section">
            <div className="container-narrow">

                {/* PAGE HEADER */}
                <div className="text-center mb-5">

                    <h1 className="page-heading">
                        Contact StackSale
                    </h1>

                    <p className="page-subheading">
                        Have a project or idea? Send us a message and our team
                        will get back to you.
                    </p>

                </div>

                <div className="row g-4">

                    {/* CONTACT INFORMATION */}
                    <div className="col-12 col-lg-5">

                        <div className="card h-100 p-4">

                            <h2 className="h4 fw-bold mb-4">
                                Get In Touch
                            </h2>

                            <div className="mb-4">
                                <h3 className="h6 fw-bold">
                                    📧 Email
                                </h3>

                                <p className="text-muted mb-0">
                                    YOUR_ADMIN_EMAIL@gmail.com
                                </p>
                            </div>

                            <div className="mb-4">
                                <h3 className="h6 fw-bold">
                                    📱 Phone
                                </h3>

                                <p className="text-muted mb-0">
                                    +91 XXXXX XXXXX
                                </p>
                            </div>

                            <div>
                                <h3 className="h6 fw-bold">
                                    📍 Location
                                </h3>

                                <p className="text-muted mb-0">
                                    India
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* CONTACT FORM */}
                    <div className="col-12 col-lg-7">

                        <div className="card p-4">

                            <h2 className="h4 fw-bold mb-4">
                                Send Us a Message
                            </h2>

                            <form onSubmit={handleSubmit}>

                                {/* NAME */}
                                <div className="mb-3">

                                    <label
                                        htmlFor="name"
                                        className="form-label fw-semibold"
                                    >
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="form-control"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* EMAIL */}
                                <div className="mb-3">

                                    <label
                                        htmlFor="email"
                                        className="form-label fw-semibold"
                                    >
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* PHONE */}
                                <div className="mb-3">

                                    <label
                                        htmlFor="phone"
                                        className="form-label fw-semibold"
                                    >
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        className="form-control"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />

                                </div>

                                {/* SUBJECT */}
                                <div className="mb-3">

                                    <label
                                        htmlFor="subject"
                                        className="form-label fw-semibold"
                                    >
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        className="form-control"
                                        placeholder="Enter message subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* MESSAGE */}
                                <div className="mb-3">

                                    <label
                                        htmlFor="message"
                                        className="form-label fw-semibold"
                                    >
                                        Message
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        className="form-control"
                                        rows="6"
                                        placeholder="Write your message..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg w-100"
                                >
                                    Send Message
                                </button>

                            </form>

                            {status && (
                                <div className="alert alert-success mt-3 mb-0">
                                    {status}
                                </div>
                            )}

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default Contact;