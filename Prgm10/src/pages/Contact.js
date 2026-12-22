import React, { useState } from 'react';

function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        e.target.reset();
    };

    return (
        <div>
            <h1>Contact Us</h1>
            <p>Have a question or a suggestion? Get in touch with us.</p>

            <div className="contact-info">
                <p><strong>Email:</strong> fsadlab@example.com</p>
                <p><strong>Phone:</strong> +91 98765 43210</p>
                <p><strong>Address:</strong> Department of CSE, Bengaluru, Karnataka</p>
                <p><strong>Office Hours:</strong> Monday to Friday, 9:00 AM to 5:00 PM</p>
            </div>

            <h2>Send us a message</h2>
            {sent && <p className="success">Thank you! Your message has been sent.</p>}
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Your Name" required />
                <input name="email" type="email" placeholder="Your Email" required />
                <textarea name="message" rows="4" placeholder="Your Message" required />
                <button type="submit">Send</button>
            </form>
        </div>
    );
}
export default Contact;
