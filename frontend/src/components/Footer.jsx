
function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer
            className="text-white mt-3"
            style={{
                background: '#1226a3',
                height: 'auto'
            }}
        >
            <div
                className="container-fluid"
                style={{
                    maxWidth: '1150px',
                    margin: '0 auto',
                    padding: '25px 20px 20px'
                }}
            >
                <div className="row align-items-start">

                    {/* LEFT - COMPANY INFORMATION */}
                    <div className="col-12 col-md-4 mb-3 mb-md-0">
                        <h5 className="text-warning fw-bold mb-2">
                            Company Information
                        </h5>

                        <p className="mb-1">
                            📍 <strong className="text-warning">Address :</strong>
                        </p>

                        <p className="small mb-2">
                            ABC Business Park,<br />
                            Pune, Maharashtra - 411001
                        </p>

                        <p className="mb-1">
                            ✉ <strong className="text-warning">Email :</strong>
                        </p>

                        <p className="small mb-2">
                            info@xybimeta.com
                        </p>

                        <p className="mb-1">
                            ☎ <strong className="text-warning">Contact :</strong>
                        </p>

                        <p className="small mb-0">
                            +91 9876543210
                        </p>
                    </div>


                    {/* CENTER - COMPANY BRAND */}
                    <div className="col-12 col-md-4 text-center mb-3 mb-md-0">

                        <h2 className="mb-2">
                            StackSale
                        </h2>

                        <p className="small mb-2">
                            Innovative Software Solutions for Modern Businesses.
                        </p>

                        <p className="small mb-0">
                            © {year} StackSale. All Rights Reserved.
                        </p>

                    </div>


                    {/* RIGHT - HR INFORMATION */}
                    <div className="col-12 col-md-4">

                        <div
                            className="text-center text-md-start ms-md-auto"
                            style={{
                                maxWidth: '260px'
                            }}
                        >

                            <h5 className="text-warning fw-bold mb-2">
                                HR Information
                            </h5>

                            <p className="mb-1">
                                👤 <strong className="text-warning">Name :</strong>
                            </p>

                            <p className="small mb-2">
                                Priya Patil
                            </p>

                            <p className="mb-1">
                                📍 <strong className="text-warning">Address :</strong>
                            </p>

                            <p className="small mb-2">
                                Pune Office
                            </p>

                            <p className="mb-1">
                                ✉ <strong className="text-warning">Email :</strong>
                            </p>

                            <p className="small mb-2">
                                hr@xybimeta.com
                            </p>

                            <p className="mb-1">
                                ☎ <strong className="text-warning">Contact :</strong>
                            </p>

                            <p className="small mb-0">
                                +91 9988776655
                            </p>

                        </div>

                    </div>

                </div>
            </div>
        </footer>
    );
}

export default Footer;

