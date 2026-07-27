const Footer = () => {
    return(
        <footer className="footer">
            <div className='footer-container'>
                <div classAame='footer-content'>
                    <div className='footer-section'>
                        <h4>Phegon Bank</h4>
                        <p>Secure banking for the modern world.</p>
                    </div>
                    <div className='footer-section'>
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className='footer-section'>
                        <h4>Contact Us</h4>
                        <p>Email: support@phegonapp.com</p>
                        <p>Phone +1 (234) 567-8900</p>
                    </div>
                </div>
                <div className='footer-bottom'>
                    <p>&copy;{new Date().getFullYear()} Phegon App. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;