import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './Registration.css';

// Fix for leaflet markers not loading correctly in React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const API_URL = "https://script.google.com/macros/s/AKfycbwqgmy5MQtv_v6B0urtd5YKMH4gmPuTJCBhCUtl3BY4B-ioJQbX-QIvoLXPddRTkf1i/exec";

const VILLAGES = {
    "Jaggampeta": ["Irripaka", "Mamidada", "Narendrapatnam", "Bhavaram", "Kandregula", "Gollalagunta", "Gurrapalem", "Balabhadrapuram", "Marripaka", "Ramavaram", "Katravulapalli", "Sita nagaram", "Jaggampeta", "J. Kothuru", "Rajapudi", "Sitarampuram", "Krishnapuram", "Govindapuram", "Manyavaripalem", "Vengayammapuram", "Mallisala"],
    "Gokavaram": ["Mallavaram", "Sivaramapatnam", "Sudikonda", "Jaganadhapuram", "Kamarajupeta", "Kothapalli", "Gokavaram", "Krishnunipalem", "Thantikonda", "Gadelapalem", "Etikayalapalli", "Gopalapuram", "Venkatanagaram", "Achyuthapuram", "Gummalladhoddi", "Bavojipeta", "Yedurupaka", "Viralankapalli", "Pentapalli", "Rampayerrampalem", "Gangampalem", "Tagurpalem", "Thirumalayapalem"],
    "Gandepalli": ["Yarrampalem", "Surampalem", "P. Nayakampalli", "K. Nayakampalli", "Yallamilli", "Murarai", "Gandepalli", "N. T. Rajapuram", "Subbayammapeta", "K. Gopalapuram", "Singarampalem", "Ramayyapalem", "Mallepalli", "Borrampalem", "Thalluru", "Uppalapadu", "Neeladriraopeta", "Z. Ragampeta"],
    "Kirlampudi": ["Somavaram", "Krishnavaram", "Burugupudi", "Somarayanampalem", "Palem", "Goneda", "Ramachandrapuram", "Thamarada", "S. Temmapuram", "Srungarayanampalem", "Bhupalapatnam", "Gaddanapalli", "Velanka", "Simhadripuram", "Jagapathinagaram", "Chillangi", "Kirlampudi", "Ramakrishnapuram", "Rajupalem", "Mukkollu", "Veeravaram"]
};

const MANDAL_CENTERS = {
    "Jaggampeta": [17.1833, 82.0500],
    "Gokavaram": [17.2667, 81.8500],
    "Gandepalli": [17.0836, 81.9214],
    "Kirlampudi": [17.28, 82.02]
};

// Map click handler component
function MapClickHandler({ onMapClick }) {
    useMapEvents({
        click(e) {
            onMapClick([e.latlng.lat, e.latlng.lng]);
        },
    });
    return null;
}

// Map center updater
function MapCenterUpdater({ center }) {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, 12);
        }
    }, [center, map]);
    return null;
}

export default function Registration() {
    const [activeTab, setActiveTab] = useState('register');

    // Expanded Registration Form State based on JCETS portal
    const [regForm, setRegForm] = useState({
        fullName: '', mobile: '', aadhaar: '', caste: '', disability: '',
        gender: '', age: '', employmentStatus: '',
        mandal: '', village: '', streetAddress: '',
        qualification: '', specialization: '', passingYear: '', marks: '',
        skillCategory: '', primarySkill: '', availability: ''
    });

    const [regMapPos, setRegMapPos] = useState(null);
    const [regMapCenter, setRegMapCenter] = useState([17.18, 81.95]);
    const [regStatus, setRegStatus] = useState({ loading: false, msg: '', type: '' });
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);

    const handleRegChange = (e) => {
        let { name, value } = e.target;

        if (name === 'aadhaar') {
            // Remove non-digits and add space every 4 digits
            const digits = value.replace(/\D/g, '');
            value = digits.replace(/(\d{4})(?=\d)/g, '$1 ').substring(0, 14);
        } else if (name === 'mobile') {
            // Only allow digits for mobile
            value = value.replace(/\D/g, '').substring(0, 10);
        }

        setRegForm(prev => {
            const newState = { ...prev, [name]: value };
            if (name === 'mandal') {
                newState.village = '';
                if (MANDAL_CENTERS[value]) {
                    setRegMapCenter(MANDAL_CENTERS[value]);
                }
            }
            return newState;
        });
    };

    const submitRegistration = async (e) => {
        e.preventDefault();
        if (API_URL.includes("PASTE_YOUR")) {
            setRegStatus({ loading: false, msg: "Database not connected. Please configure API_URL.", type: "err" });
            return;
        }

        setRegStatus({ loading: true, msg: '', type: '' });
        const payload = {
            action: "register", ...regForm, lat: regMapPos?.[0]?.toFixed(5), lng: regMapPos?.[1]?.toFixed(5)
        };

        try {
            await fetch(API_URL, { 
                method: "POST", 
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8",
                },
                body: JSON.stringify(payload) 
            });
            
            // With no-cors, the response is opaque, so we assume success if no network error occurred.
            setRegStatus({ loading: false, msg: "", type: "ok" });
            setShowSuccessPopup(true);
            setRegForm({
                fullName: '', mobile: '', aadhaar: '', caste: '', disability: '', gender: '', age: '', employmentStatus: '',
                mandal: '', village: '', streetAddress: '',
                qualification: '', specialization: '', passingYear: '', marks: '', skillCategory: '', primarySkill: '', availability: ''
            });
            setRegMapPos(null);
        } catch (err) {
            setRegStatus({ loading: false, msg: "Network error. Could not reach the server.", type: "err" });
        }
    };

    return (
        <div className="registration-page" style={{ paddingTop: "100px" }}>




            {activeTab === 'register' && (
                <div className="reg-form-container">
                    <div className="form-header">
                        <h2>CANDIDATE REGISTRATION FORM</h2>
                        <p>Fill Your Personal &amp; Professional Information. All details submitted here are routed directly to the Jaggampeta Constituency Skill Mapping Cell.</p>
                    </div>

                    <form onSubmit={submitRegistration}>
                        {/* SECTION 1 */}
                        <h3 className="form-section-title">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                            1. Personal &amp; Contact Details
                        </h3>

                        <div className="form-grid-3">
                            <div className="form-group">
                                <label>Full Name (As per Aadhaar) <span className="req">*</span></label>
                                <input type="text" name="fullName" value={regForm.fullName} onChange={handleRegChange} placeholder="e.g. Kondaveeti Durga Prasad" required />
                            </div>
                            <div className="form-group">
                                <label>Mobile Number (WhatsApp) <span className="req">*</span></label>
                                <input type="tel" name="mobile" value={regForm.mobile} onChange={handleRegChange} maxLength="10" minLength="10" pattern="\d{10}" required />
                            </div>
                            <div className="form-group">
                                <label>Full 12-Digit Aadhaar Number <span className="req">*</span></label>
                                <input type="text" name="aadhaar" value={regForm.aadhaar} onChange={handleRegChange} maxLength="14" minLength="14" pattern="\d{4} \d{4} \d{4}" placeholder="e.g. 1234 5678 9012" required />
                            </div>
                        </div>

                        <div className="form-grid-3">
                            <div className="form-group">
                                <label>Caste / Category <span className="req">*</span></label>
                                <select name="caste" value={regForm.caste} onChange={handleRegChange} required>
                                    <option value="">Select Category</option>
                                    <option>OC (Open Category)</option>
                                    <option>BC-A</option>
                                    <option>BC-B</option>
                                    <option>BC-C</option>
                                    <option>BC-D</option>
                                    <option>BC-E</option>
                                    <option>SC</option>
                                    <option>ST</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Person with Disability (Divyangjan) <span className="req">*</span></label>
                                <select name="disability" value={regForm.disability} onChange={handleRegChange} required>
                                    <option value="">Select Status</option>
                                    <option>No, I do not have a disability</option>
                                    <option>Yes, Visually Impaired</option>
                                    <option>Yes, Hearing Impaired</option>
                                    <option>Yes, Orthopedically Handicapped</option>
                                    <option>Yes, Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Gender <span className="req">*</span></label>
                                <select name="gender" value={regForm.gender} onChange={handleRegChange} required>
                                    <option value="">Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-grid-2">
                            <div className="form-group">
                                <label>Age (Years) <span className="req">*</span></label>
                                <input type="number" name="age" value={regForm.age} onChange={handleRegChange} min="18" max="60" placeholder="e.g. 24" required />
                            </div>
                            <div className="form-group">
                                <label>Current Employment Status <span className="req">*</span></label>
                                <select name="employmentStatus" value={regForm.employmentStatus} onChange={handleRegChange} required>
                                    <option value="">Select Status</option>
                                    <option>Unemployed (Fresher)</option>
                                    <option>Unemployed (Experienced)</option>
                                    <option>Currently Employed (Looking for change)</option>
                                    <option>Student / Pursuing Education</option>
                                    <option>Self-Employed / Freelance</option>
                                </select>
                            </div>
                        </div>


                        {/* SECTION 2 */}
                        <h3 className="form-section-title">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            2. Mandal &amp; Village Residence Details
                        </h3>

                        <div className="form-grid-3">
                            <div className="form-group">
                                <label>Constituency Mandal <span className="req">*</span></label>
                                <select name="mandal" value={regForm.mandal} onChange={handleRegChange} required>
                                    <option value="">Select Mandal</option>
                                    <option>Jaggampeta</option>
                                    <option>Gokavaram</option>
                                    <option>Gandepalli</option>
                                    <option>Kirlampudi</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Village / Panchayat <span className="req">*</span></label>
                                <select name="village" value={regForm.village} onChange={handleRegChange} required disabled={!regForm.mandal}>
                                    <option value="">{regForm.mandal ? "Select Village" : "Select Mandal First"}</option>
                                    {regForm.mandal && VILLAGES[regForm.mandal]?.map(v => <option key={v} value={v}>{v}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Street Address / House Door No.</label>
                                <input type="text" name="streetAddress" value={regForm.streetAddress} onChange={handleRegChange} placeholder="e.g. Door No. 3-45, Main Road" />
                            </div>
                        </div>



                        {/* SECTION 3 */}
                        <h3 className="form-section-title">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            3. Qualification &amp; Technical Skill Matrix
                        </h3>

                        <div className="form-grid-3">
                            <div className="form-group">
                                <label>Highest Qualification <span className="req">*</span></label>
                                <select name="qualification" value={regForm.qualification} onChange={handleRegChange} required>
                                    <option value="">Select Qualification</option>
                                    <option>Below 10th Class</option>
                                    <option>SSC / 10th Class</option>
                                    <option>Intermediate</option>
                                    <option>ITI</option>
                                    <option>Diploma (Polytechnic)</option>
                                    <option>Bachelor's Degree (BA/BCom/BSc/BBA)</option>
                                    <option>Engineering (BTech/BE)</option>
                                    <option>Master's Degree (MA/MCom/MSc/MBA/MCA)</option>
                                    <option>MTech / PhD</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Specialization / Major Stream</label>
                                <input type="text" name="specialization" value={regForm.specialization} onChange={handleRegChange} placeholder="e.g. Computer Science, Accounts, Electrical" />
                            </div>
                            <div className="form-group">
                                <label>Passing Year <span className="req">*</span></label>
                                <input type="number" name="passingYear" value={regForm.passingYear} onChange={handleRegChange} min="1980" max="2030" placeholder="e.g. 2022" required />
                            </div>
                        </div>

                        <div className="form-grid-2">
                            <div className="form-group">
                                <label>Marks Percentage / CGPA <span className="req">*</span></label>
                                <input type="text" name="marks" value={regForm.marks} onChange={handleRegChange} placeholder="e.g. 82.5% or 8.4 CGPA" required />
                            </div>
                            <div className="form-group">
                                <label>Skill Category <span className="req">*</span></label>
                                <select name="skillCategory" value={regForm.skillCategory} onChange={handleRegChange} required>
                                    <option value="">Select Category</option>
                                    <option>IT / Software / Computers</option>
                                    <option>Engineering Core (Civil/Mech/Electrical)</option>
                                    <option>Accounting / Finance / Data Entry</option>
                                    <option>Healthcare / Pharmacy / Nursing</option>
                                    <option>Teaching / Education</option>
                                    <option>Sales / Marketing / BPO</option>
                                    <option>Agriculture / Farming Tech</option>
                                    <option>Skilled Trades (Electrician, Plumber, Fitter)</option>
                                    <option>Unskilled / Manual Labour / Support Staff</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-grid-2">
                            <div className="form-group">
                                <label>Primary Skill <span className="req">*</span></label>
                                <input type="text" name="primarySkill" value={regForm.primarySkill} onChange={handleRegChange} required />
                            </div>
                            <div className="form-group">
                                <label>Availability Status <span className="req">*</span></label>
                                <select name="availability" value={regForm.availability} onChange={handleRegChange} required>
                                    <option value="">Select Status</option>
                                    <option>Available immediately</option>
                                    <option>Available in 15 days</option>
                                    <option>Available in 30 days</option>
                                    <option>Currently employed</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="reg-submit-btn" disabled={regStatus.loading}>
                            {regStatus.loading ? "Submitting Profile..." : "Submit Candidate Registration"}
                        </button>
                        {regStatus.msg && (
                            <div className={`form-group ${regStatus.type === 'err' ? 'req' : ''}`} style={{ marginTop: '1rem', color: regStatus.type === 'ok' ? '#4ade80' : '#ef4444', textAlign: 'center', fontWeight: 'bold' }}>
                                {regStatus.msg}
                            </div>
                        )}
                    </form>
                </div>
            )}

            {activeTab === 'track' && (
                <div className="reg-form-container" style={{ textAlign: 'center', padding: '4rem' }}>
                    <svg width="64" height="64" fill="none" stroke="#64748b" viewBox="0 0 24 24" style={{ margin: '0 auto 1rem' }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    <h2 style={{ color: '#f8fafc', margin: '0 0 1rem' }}>Track Application Feature Coming Soon</h2>
                    <p style={{ color: '#94a3b8' }}>Once the database goes live, you will be able to enter your Aadhaar and Mobile number to download your registration receipt here.</p>
                </div>
            )}

            {showSuccessPopup && (
                <div className="custom-popup-overlay">
                    <div className="custom-popup-box">
                        <div className="popup-icon">✅</div>
                        <h3>Registration Successfully</h3>
                        <button onClick={() => setShowSuccessPopup(false)} className="popup-close-btn">OK</button>
                    </div>
                </div>
            )}

        </div>
    );
}
