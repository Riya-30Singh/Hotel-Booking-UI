import "../styles/variables.css";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { hotel, subjects } from "../data/mockSiteInfo";
import { submitContactMessage } from "../services/contactService";
import styles from "./Contact.module.css";

const empty = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email, like name@example.com.";
  if (!v.subject) e.subject = "Choose what your message is about.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters so we can help.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [reference, setReference] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      const res = await submitContactMessage(values);
      setReference(res.reference);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => { setValues(empty); setErrors({}); setStatus("idle"); };

  const details = [
    { Icon: MapPin, label: "Visit us", text: hotel.address },
    { Icon: Phone, label: "Call us", text: hotel.phone, href: "tel:" + hotel.phone.replace(/\s/g, "") },
    { Icon: Mail, label: "Email us", text: hotel.email, href: "mailto:" + hotel.email },
    { Icon: Clock, label: "Hours", text: hotel.hours },
  ];

  const field = (name, label, props = {}) => {
    const common = {
      id: name, name, value: values[name], onChange,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-err" : undefined,
    };
    return (
      <div className={styles.field}>
        <label htmlFor={name}>{label}</label>
        {props.as === "textarea" ? (
          <textarea {...common} rows={5} />
        ) : props.as === "select" ? (
          <select {...common}>
            <option value="">Select a subject</option>
            {subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
        ) : (
          <input {...common} type={props.type || "text"} autoComplete={props.autoComplete} />
        )}
        {errors[name] && <p id={name + "-err"} className={styles.error} role="alert">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1>We'd love to hear from you</h1>
          <p>Planning a stay, changing a booking or just curious? Write to us and a real person will reply.</p>
        </div>
      </section>

      <section className={styles.wrap}>
        <div className={styles.layout}>
          <aside className={styles.info}>
            <h2>Get in touch</h2>
            <ul>
              {details.map(({ Icon, label, text, href }) => (
                <li key={label}>
                  <span className={styles.iconBox}><Icon size={20} aria-hidden="true" /></span>
                  <div>
                    <strong>{label}</strong>
                    {href ? <a href={href}>{text}</a> : <span>{text}</span>}
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.map} role="img" aria-label="Map placeholder for the hotel location">
              <MapPin size={28} aria-hidden="true" />
              <span>Map placeholder</span>
            </div>
          </aside>

          <div className={styles.formCard}>
            {status === "sent" ? (
              <div className={styles.success} role="status">
                <CheckCircle2 size={48} aria-hidden="true" />
                <h2>Message sent</h2>
                <p>Thank you, {values.name.split(" ")[0]}. We'll reply to {values.email} within one working day.</p>
                <p className={styles.ref}>Reference: {reference}</p>
                <p className={styles.demo}>Demo only: no message was actually sent.</p>
                <button type="button" className={styles.btn} onClick={reset}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h2>Send a message</h2>
                <div className={styles.row}>
                  {field("name", "Full name", { autoComplete: "name" })}
                  {field("email", "Email", { type: "email", autoComplete: "email" })}
                </div>
                {field("subject", "Subject", { as: "select" })}
                {field("message", "Message", { as: "textarea" })}
                {status === "failed" && <p className={styles.error} role="alert">Something went wrong. Please try again.</p>}
                <button type="submit" className={styles.btn} disabled={status === "sending"}>
                  <Send size={18} aria-hidden="true" />
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
