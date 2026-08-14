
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
    const [isSending, setIsSending] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsSending(true);
        setStatus('');

        try {
            const response = await fetch(
                'https://formsubmit.co/ajax/mp756225@gmail.com',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        phone: formData.phone,
                        subject: formData.subject,
                        message: formData.message,

                        _subject: `New Contact Enquiry - ${ formData.name } `,
                        _template: 'table',
                    }),
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                setStatus(
                    'Thank you! Your message has been sent successfully. We will contact you soon.'
                );

                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: '',
                });
            } else {
                setStatus(
                    'Unable to send your message. Please try again later.'
                );
            }
        } catch (error) {
            console.error('Contact form error:', error);

            setStatus(
                'Something went wrong. Please try again later.'
            );
        } finally {
            setIsSending(false);
        }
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
                                    mp756225@gmail.com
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
                                    disabled={isSending}
                                >
                                    {isSending
                                        ? 'Sending...'
                                        : 'Send Message'}
                                </button>

                            </form>


                            {/* STATUS */}
                            {status && (
                                <div className="alert alert-info mt-3 mb-0">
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

