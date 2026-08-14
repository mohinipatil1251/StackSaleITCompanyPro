
import { Link } from 'react-router-dom';

function Home() {
    const services = [
        {
            id: 1,
            icon: '💻',
            title: 'Web Development',
            description:
                'Modern, responsive and high-performance websites built for businesses and startups.',
        },
        {
            id: 2,
            icon: '📱',
            title: 'Mobile Applications',
            description:
                'User-friendly mobile applications designed for Android and iOS experiences.',
        },
        {
            id: 3,
            icon: '☁️',
            title: 'Cloud Solutions',
            description:
                'Scalable and secure cloud solutions that help businesses grow faster.',
        },
        {
            id: 4,
            icon: '🤖',
            title: 'AI Solutions',
            description:
                'Smart AI-powered solutions that automate processes and improve productivity.',
        },
    ];

    return (
        <>
            {/* ==================== HERO SECTION ==================== */}
            <section className="section">
                <div className="container-narrow hero-gradient p-4 p-md-5">

                    <div className="row align-items-center g-4">

                        {/* ==================== LEFT - STACKSALE LOGO ==================== */}
                        <div className="col-12 col-lg-2 text-center">

                            <img
                                src="/stacksale logo.jpeg"
                                alt="StackSale Logo"
                                style={{
                                    width: '190px',
                                    height: '190px',
                                    objectFit: 'contain',
                                    borderRadius: '20px',
                                    backgroundColor: 'white',
                                    padding: '10px',
                                    boxShadow:
                                        '0 10px 30px rgba(0,0,0,0.25)',
                                }}
                            />

                        </div>


                        {/* ==================== CENTER - HERO CONTENT ==================== */}
                        <div className="col-12 col-lg-6 text-center text-lg-start">

                            <h1
                                style={{
                                    fontSize: 'clamp(32px, 5vw, 56px)',
                                    fontWeight: 800,
                                    lineHeight: 1.1,
                                }}
                            >
                                Build Smart Digital
                                <br />
                                Solutions with{' '}
                                <span className="text-warning">
                                    StackSale
                                </span>
                            </h1>

                            <p
                                className="mt-3 mb-4"
                                style={{
                                    fontSize: 'clamp(15px, 2vw, 20px)',
                                }}
                            >
                                We deliver modern web, mobile, cloud and AI
                                solutions for startups and enterprises.
                            </p>

                            {/* BUTTONS */}
                            <div
                                className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start"
                            >

                                <Link
                                    to="/services"
                                    className="btn btn-warning btn-lg fw-bold"
                                >
                                    Explore Services
                                </Link>

                                <Link
                                    to="/contact"
                                    className="btn btn-outline-light btn-lg fw-bold"
                                >
                                    Contact Us
                                </Link>

                            </div>

                        </div>


                        {/* ==================== RIGHT - IMAGE2 ==================== */}
                        <div className="col-12 col-lg-4 text-center">

                            <img
                                src="/image2.jpg"
                                alt="StackSale Technology"
                                style={{
                                    width: '100%',
                                    maxWidth: '280px',
                                    height: '220px',
                                    objectFit: 'cover',
                                    borderRadius: '20px',
                                    boxShadow:
                                        '0 8px 25px rgba(0,0,0,0.20)',
                                }}
                            />

                        </div>

                    </div>

                </div>
            </section>


            {/* ==================== WHO WE ARE SECTION ==================== */}
            <section className="section py-3">
                <div className="container-narrow">

                    <div
                        className="card border-0 shadow-lg"
                        style={{
                            borderRadius: '24px',
                            backgroundColor: '#ffffff',
                        }}
                    >

                        {/* ==================== CONTENT ==================== */}
                        <div className="p-4 p-md-4">

                            <div className="text-center">

                                <span
                                    className="badge bg-primary px-3 py-2 mb-3"
                                    style={{
                                        borderRadius: '20px',
                                        letterSpacing: '1px',
                                    }}
                                >
                                    WHO WE ARE
                                </span>


                                <h2
                                    className="fw-bold mb-2"
                                    style={{
                                        color: '#0b1f8f',
                                        fontSize:
                                            'clamp(28px, 4vw, 42px)',
                                        lineHeight: '1.2',
                                    }}
                                >
                                    We Build Digital
                                    <br />
                                    <span style={{ color: '#0d6efd' }}>
                                        Solutions That Matter
                                    </span>
                                </h2>


                                {/* Yellow underline */}
                                <div
                                    style={{
                                        width: '70px',
                                        height: '4px',
                                        backgroundColor: '#ffc107',
                                        borderRadius: '10px',
                                        margin: '0 auto 15px auto',
                                    }}
                                />

                            </div>


                            <p
                                className="text-muted text-center mb-2"
                                style={{
                                    fontSize: '16px',
                                    lineHeight: '1.6',
                                }}
                            >
                                StackSale is a technology company focused on
                                building modern, reliable and scalable digital
                                solutions for businesses and startups.
                            </p>


                            <p
                                className="text-muted text-center mb-3"
                                style={{
                                    fontSize: '15px',
                                    lineHeight: '1.6',
                                }}
                            >
                                From web and mobile applications to cloud and
                                AI solutions, we combine technology, creativity
                                and business understanding to turn ideas into
                                powerful digital experiences.
                            </p>


                            <div className="text-center">

                                <Link
                                    to="/about"
                                    className="btn btn-primary px-4 py-2 fw-bold"
                                    style={{
                                        borderRadius: '10px',
                                    }}
                                >
                                    Learn More →
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>
            </section>


            {/* ==================== SERVICES SECTION ==================== */}
            <section className="section">
                <div className="container-narrow">

                    <h2 className="page-heading text-center mb-3">
                        Our Services
                    </h2>

                    <p className="page-subheading text-center mb-5">
                        Complete technology solutions for modern businesses.
                    </p>


                    <div className="card-grid">

                        {services.map((service) => (
                            <div
                                className="card h-100 p-4 text-center"
                                key={service.id}
                            >

                                <div
                                    style={{
                                        fontSize: '45px',
                                        marginBottom: '15px',
                                    }}
                                >
                                    {service.icon}
                                </div>


                                <h3 className="h5 fw-bold">
                                    {service.title}
                                </h3>


                                <p className="text-muted mb-0">
                                    {service.description}
                                </p>

                            </div>
                        ))}

                    </div>


                    <div className="text-center mt-5">

                        <Link
                            to="/services"
                            className="btn btn-primary btn-lg"
                        >
                            View All Services →
                        </Link>

                    </div>

                </div>
            </section>


            {/* ==================== ABOUT INTRO ==================== */}
            <section className="section">
                <div className="container-narrow text-center">

                    <h2 className="page-heading">
                        Why Choose StackSale?
                    </h2>

                    <p className="page-subheading mt-3">
                        We combine technology, creativity and business
                        understanding to create reliable digital solutions
                        that help businesses grow and succeed.
                    </p>

                </div>
            </section>


            {/* ==================== STATS ==================== */}
            <section className="section">
                <div className="container-narrow">

                    <div className="row text-center g-4">

                        {/* PROJECTS */}
                        <div className="col-6 col-lg-3">
                            <div className="card p-4 h-100">

                                <h2 className="fw-bold text-primary">
                                    50+
                                </h2>

                                <p className="mb-0">
                                    Projects
                                </p>

                            </div>
                        </div>


                        {/* CLIENTS */}
                        <div className="col-6 col-lg-3">
                            <div className="card p-4 h-100">

                                <h2 className="fw-bold text-primary">
                                    30+
                                </h2>

                                <p className="mb-0">
                                    Happy Clients
                                </p>

                            </div>
                        </div>


                        {/* EXPERIENCE */}
                        <div className="col-6 col-lg-3">
                            <div className="card p-4 h-100">

                                <h2 className="fw-bold text-primary">
                                    5+
                                </h2>

                                <p className="mb-0">
                                    Years Experience
                                </p>

                            </div>
                        </div>


                        {/* SUPPORT */}
                        <div className="col-6 col-lg-3">
                            <div className="card p-4 h-100">

                                <h2 className="fw-bold text-primary">
                                    24/7
                                </h2>

                                <p className="mb-0">
                                    Support
                                </p>

                            </div>
                        </div>

                    </div>

                </div>
            </section>


            {/* ==================== CTA SECTION ==================== */}
            <section className="section">
                <div className="container-narrow">

                    <div className="hero-gradient text-center p-4 p-md-5">

                        <h2 className="text-white">
                            Have an Idea?
                        </h2>

                        <h3 className="text-white">
                            Let's Build It Together.
                        </h3>

                        <p className="text-white-50 mt-3">
                            Tell us about your project and let's turn your
                            idea into a powerful digital solution.
                        </p>


                        <Link
                            to="/contact"
                            className="btn btn-warning btn-lg fw-bold mt-2"
                        >
                            Start a Conversation →
                        </Link>

                    </div>

                </div>
            </section>
        </>
    );
}

export default Home;

