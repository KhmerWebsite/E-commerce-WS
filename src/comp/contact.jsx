 import "./contact.css";

export default function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <div className="contact-wrapper">   {/* <— add this */}
      <div className="contact-card">
        <h2 className="contact-title">#CONTACT US</h2>

        <form onSubmit={handleSubmit} className="contact-form">
          <label>Name</label>
          <input type="text" />

          <label>Email</label>
          <input type="email" />

          <label>Subject</label>
          <input type="text" />

          <label>Message</label>
          <textarea></textarea>

          <button>Send</button>
        </form>
      </div>
    </div>
  );
}