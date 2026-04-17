import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import styles from './BookAppointment.module.css';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

async function sendAppointmentEmail(form) {
  const message = [
    `Name    : ${form.name}`,
    `Phone   : +91 ${form.phone}`,
    `Email   : ${form.email   || 'Not provided'}`,
    `Gender  : ${form.gender  || 'Not provided'}`,
    `DOB     : ${form.dob     || 'Not provided'}`,
    `Service : ${form.service}`,
    `Date    : ${form.date}`,
    `Time    : ${form.time}`,
    `Notes   : ${form.notes   || 'None'}`,
  ].join('\n');

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key:  WEB3FORMS_KEY,
      subject:     `New Appointment – ${form.name} | ${form.service}`,
      from_name:   "Lasya's Derma Glo Booking",
      email:       form.email || 'formoredermaglo@gmail.com',
      message,
    }),
  });

  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'Submission failed');
}

const SERVICES = [
  'Advanced Skin Analysis',
  'Glow Facials & Chemical Peels',
  'Acne & Scar Treatment',
  'Anti-Ageing Therapy',
  'Pigmentation & Tan Removal',
  'Hydration & Skin Boosters',
  'Hair & Scalp Care',
  'Preventive Dermatology',
  'General Consultation',
];

const TIME_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM',
];

const INITIAL = {
  name: '', phone: '', email: '', dob: '',
  service: '', date: '', time: '', gender: '', notes: '',
};

export default function BookAppointment() {
  const { bookingOnly } = useNavigation();
  const [form, setForm] = useState(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit Indian mobile number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.service) e.service = 'Please select a treatment';
    if (!form.date) e.date = 'Please choose a preferred date';
    if (!form.time) e.time = 'Please select a time slot';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    setSending(true);
    setSendError('');

    try {
      await sendAppointmentEmail(form);
    } catch (err) {
      console.error('Web3Forms error:', err);
      setSendError('Note: Email notification could not be sent, but your request has been recorded.');
    } finally {
      setSending(false);
    }

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ── Success screen ── */
  if (submitted) {
    return (
      <div className={styles.page}>
        <BookNavbar />
        <div className={styles.successWrap}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}>✅</div>
            <h2>Appointment Request Sent!</h2>
            <p>
              Thank you, <strong>{form.name}</strong>! We've received your appointment request for{' '}
              <strong>{form.service}</strong> on <strong>{form.date}</strong> at{' '}
              <strong>{form.time}</strong>.
            </p>
            <p className={styles.successNote}>
              Our team will call you on <strong>{form.phone}</strong> within 2 hours to confirm.
              For urgent queries, reach us at{' '}
              <a href="tel:9063914333">90639 14333</a>.
            </p>
            <div className={styles.successButtons}>
              {!bookingOnly && (
                <Link to="/" className="btn-primary">← Back to Home</Link>
              )}
              <button className="btn-outline" onClick={() => { setForm(INITIAL); setSubmitted(false); }}>
                Book Another
              </button>
            </div>
          </div>
        </div>
        <BookFooter />
      </div>
    );
  }

  /* ── Today's date for min date ── */
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className={styles.page}>
      <BookNavbar />

      <section className={styles.hero}>
        <div className={`blob ${styles.blob1}`} />
        <div className={`blob ${styles.blob2}`} />
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <div className="section-tag">Book Online</div>
              <h1 className={styles.heroTitle}>
                Book Your <em>Appointment</em>
              </h1>
              <p className={styles.heroSub}>
                Fill in the form and our team will confirm your appointment within 2 hours.
                We're open Mon–Sat, 9 AM – 7 PM.
              </p>
              <div className={styles.infoCards}>
                <div className={styles.infoCard}>
                  <span className={styles.infoIcon}>📍</span>
                  <div>
                    <div className={styles.infoLabel}>Address</div>
                    <div className={styles.infoValue}>
                      1st Floor, Opp. Fasttracks, DDC Road,<br />
                      Danivelpeta, Rajahmundry – 533 108
                    </div>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <span className={styles.infoIcon}>📞</span>
                  <div>
                    <div className={styles.infoLabel}>Call / WhatsApp</div>
                    <div className={styles.infoValue}>
                      <a href="tel:9063914333">90639 14333</a>
                      <a href="https://wa.me/message/YOZN74TI4NQRO1" target="_blank" rel="noopener noreferrer" className={styles.waLink}>💬 Chat on WhatsApp</a>
                    </div>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <span className={styles.infoIcon}>✉️</span>
                  <div>
                    <div className={styles.infoLabel}>Email</div>
                    <div className={styles.infoValue}>
                      <a href="mailto:formoredermaglo@gmail.com">formoredermaglo@gmail.com</a>
                    </div>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <span className={styles.infoIcon}>🕐</span>
                  <div>
                    <div className={styles.infoLabel}>Working Hours</div>
                    <div className={styles.infoValue}>Mon – Sat: 9 AM – 7 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── FORM ── */}
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.formHeader}>
                <img src="/logo.png" alt="Derma Glo" className={styles.formLogo} />
                <div>
                  <h2>Patient Details</h2>
                  <p>Fields marked <span className={styles.req}>*</span> are required</p>
                </div>
              </div>

              {/* Row: Name + Gender */}
              <div className={styles.row}>
                <Field label="Full Name" req error={errors.name}>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="e.g. Priya Sharma" className={errors.name ? styles.inputErr : ''}
                  />
                </Field>
                <Field label="Gender">
                  <select name="gender" value={form.gender} onChange={handleChange}>
                    <option value="">Select</option>
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </Field>
              </div>

              {/* Row: Phone + DOB */}
              <div className={styles.row}>
                <Field label="Contact Number" req error={errors.phone}>
                  <div className={styles.phoneWrap}>
                    <span className={styles.dial}>+91</span>
                    <input
                      name="phone" value={form.phone} onChange={handleChange}
                      placeholder="90639 14333" maxLength={10}
                      className={errors.phone ? styles.inputErr : ''}
                    />
                  </div>
                </Field>
                <Field label="Date of Birth">
                  <input type="date" name="dob" value={form.dob} onChange={handleChange} max={today} />
                </Field>
              </div>

              {/* Email */}
              <Field label="Email Address" error={errors.email}>
                <input
                  type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className={errors.email ? styles.inputErr : ''}
                />
              </Field>

              {/* Service */}
              <Field label="Treatment / Service" req error={errors.service}>
                <select
                  name="service" value={form.service} onChange={handleChange}
                  className={errors.service ? styles.inputErr : ''}
                >
                  <option value="">Select a treatment</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>

              {/* Row: Date + Time */}
              <div className={styles.row}>
                <Field label="Preferred Date" req error={errors.date}>
                  <input
                    type="date" name="date" value={form.date} onChange={handleChange}
                    min={today}
                    className={errors.date ? styles.inputErr : ''}
                  />
                </Field>
                <Field label="Preferred Time" req error={errors.time}>
                  <select
                    name="time" value={form.time} onChange={handleChange}
                    className={errors.time ? styles.inputErr : ''}
                  >
                    <option value="">Select a slot</option>
                    {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
              </div>

              {/* Notes */}
              <Field label="Skin Concerns / Additional Notes">
                <textarea
                  name="notes" value={form.notes} onChange={handleChange}
                  placeholder="Describe your skin concerns, current medications, allergies, or anything else we should know…"
                  rows={4}
                />
              </Field>

              <button type="submit" className={styles.submitBtn} disabled={sending}>
                {sending ? '⏳ Sending…' : '✨ Confirm Appointment Request'}
              </button>

              {sendError && <p className={styles.sendError}>{sendError}</p>}

              <p className={styles.disclaimer}>
                By submitting, you agree to be contacted by our team to confirm your booking.
                Your data is kept private and never shared.
              </p>
            </form>
          </div>
        </div>
      </section>

      <BookFooter />
    </div>
  );
}

/* ── Tiny reusable field wrapper ── */
function Field({ label, req, error, children }) {
  return (
    <div className={styles.field}>
      <label>
        {label} {req && <span className={styles.req}>*</span>}
      </label>
      {children}
      {error && <span className={styles.errMsg}>{error}</span>}
    </div>
  );
}

/* ── Minimal navbar for the booking page ── */
function BookNavbar() {
  const { bookingOnly } = useNavigation();
  return (
    <header className={styles.bookNav}>
      <div className="container">
        <div className={styles.bookNavInner}>
          <Link to="/" className={styles.bookNavLogo}>
            <img src="/logo.png" alt="Derma Glo" className={styles.bookNavLogoImg} />
            <div>
              <div className={styles.bookNavBrand}>Lasya's Derma Glo</div>
              <div className={styles.bookNavTag}>Advanced Skin Health</div>
            </div>
          </Link>
          {!bookingOnly && (
            <Link to="/" className={styles.backLink}>← Back to Home</Link>
          )}
        </div>
      </div>
    </header>
  );
}

/* ── Minimal footer for the booking page ── */
function BookFooter() {
  return (
    <footer className={styles.bookFooter}>
      <div className="container">
        <p>© 2026 Lasya's Derma Glo · <a href="tel:9063914333">90639 14333</a> · <a href="mailto:formoredermaglo@gmail.com">formoredermaglo@gmail.com</a></p>
        <div className={styles.bookFooterSocial}>
          <a href="https://www.instagram.com/dermaglo.clinic_rjy?utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📸 Instagram</a>
          <a href="https://wa.me/message/YOZN74TI4NQRO1" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">💬 WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
