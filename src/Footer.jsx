import React from "react";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-container">
                {/* 1. About Section */}
                <div className="footer-content">
                    <h3 className="footer-logo">Inspire <span>Classes</span></h3>
                    <p>
                        Peshour (Rahui) ka bharosemand educational institute. Hum students ko
                        behtar bhavishya ke liye sahi disha aur quality education dete hain.
                    </p>
                    <div className="social-links">
                        <a href="#" title="Facebook">FB</a>
                        <a href="#" title="Instagram">IG</a>
                        <a href="#" title="YouTube">YT</a>
                    </div>
                </div>

                {/* 2. Quick Links */}
                <div className="footer-content">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#faculty">Our Faculty</a></li>
                        <li><a href="#excursion">Excursion</a></li>
                        <li><a href="#about">About Us</a></li>
                    </ul>
                </div>

                {/* 3. Contact Info */}
                <div className="footer-content">
                    <h4>Contact Us</h4>
                    <p>📍 Peshour Nadipar, Chowk Bazar</p>
                    <p>Rahui, Nalanda, Bihar - 803119</p>
                    <p>📞 +91 6299437157</p> {/* Yahan apna asli number daal dena bhai */}
                    <p>📞 +91 7488299012</p>
                    <p>📧 info.theinspire@gmail.com</p>
                </div>

                {/* 4. Location/Map Preview */}
                <div className="footer-content">
                    <h4>Find Us</h4>
                    <div className="footer-map">
                        {/* Google Maps link updated for Rahui, Nalanda area */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.645678434!2d85.5928!3d25.2456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f28be545848461%3A0xd9d8cbcb7eefad5f!2sPeshaur%2C%20Bihar!5e0!3m2!1sen!2sin!4v1713063540000!5m2!1sen!2sin"
                            width="100%"
                            height="150"
                            style={{ border: 0, borderRadius: "8px" }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Inspire Classes. Developed with ❤️ by Rahul Kumar</p>
            </div>
        </footer>
    );
};

export default Footer;