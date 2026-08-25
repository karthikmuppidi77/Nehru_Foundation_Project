import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="contact-band yellow-band">
        <div className="contact-item">
          <div className="icon-circle green">
            <Phone size={36} color="white" />
          </div>
          <span className="contact-text">70329 69434</span>
        </div>
        <div className="contact-item">
          <div className="icon-circle red">
            <Mail size={36} color="white" />
          </div>
          <span className="contact-text">Jyothulanehrufoundation1@gmail.com</span>
        </div>
      </div>
      
      <div className="contact-band red-band">
        <div className="contact-item address-item">
          <div className="icon-circle yellow">
            <MapPin size={36} color="#b45309" />
          </div>
          <span className="contact-text text-white">
            D. No. 1-9/ ఇర్రిపాక - 533435., జగ్గంపేట మండలం, కాకినాడ జిల్లా. (ఏపీ)<br/>ఇండియా
          </span>
        </div>
      </div>
    </footer>
  );
}
