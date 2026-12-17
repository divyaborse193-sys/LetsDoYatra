
import { useState } from 'react';
import './Home.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    destination: '',
    travelDate: '',
    travelers: '1',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ''
    }));

    setSuccess(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.destination) {
      newErrors.destination = 'Please select a destination';
    }

    const today = new Date();
    const todayString =
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    if (!formData.travelDate) {
      newErrors.travelDate = 'Please select your travel date';
    } else if (formData.travelDate < todayString) {
      newErrors.travelDate = 'Please select a future date';
    }

    if (
      !formData.travelers ||
      !Number.isInteger(Number(formData.travelers)) ||
      Number(formData.travelers) < 1
    ) {
      newErrors.travelers = 'Enter at least 1 traveler';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess(false);
      return;
    }

    console.log('Travel Inquiry:', formData);

    setErrors({});
    setSuccess(true);

    setFormData({
      name: '',
      email: '',
      destination: '',
      travelDate: '',
      travelers: '1',
      message: ''
    });
  };

  return (
    <div className="inquiry-page">

      <div className="inquiry-card">

        {/* LEFT SIDE */}
        <div className="inquiry-left">

          <div className="inquiry-brand">
            <span>✈</span> LetsDoYatra
          </div>

          <div className="inquiry-left-content">
            <span className="inquiry-tag">EXPLORE THE WORLD</span>

            <h1>
              Your Next
              <br />
              Adventure
              <br />
              <span>Starts Here.</span>
            </h1>

            <p>
              Every journey begins with a dream.
              Tell us where you want to go, and
              let's make your travel dreams come true.
            </p>

            <div className="inquiry-highlight">
              <span>✦</span>
              Your Journey, Your Story.
            </div>
          </div>

          <div className="inquiry-left-footer">
            Discover places. Create memories.
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="inquiry-right">

          <div className="inquiry-heading">
            <span className="inquiry-small-title">
              LET'S PLAN TOGETHER
            </span>

            <h2>Plan Your Journey</h2>

            <p>
              Fill in your travel details and
              we'll help you plan something special.
            </p>
          </div>

          {success && (
            <div className="inquiry-success">
              ✓ Your inquiry has been submitted successfully!
              Thank you for choosing LetsDoYatra.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>

            <div className="inquiry-field">
              <label>Full Name *</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />

              {errors.name && (
                <span className="inquiry-error">{errors.name}</span>
              )}
            </div>

            <div className="inquiry-field">
              <label>Email Address *</label>

              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (
                <span className="inquiry-error">{errors.email}</span>
              )}
            </div>

            <div className="inquiry-field">
              <label>Destination *</label>

              <select
                name="destination"
                value={formData.destination}
                onChange={handleChange}
              >
                <option value="">Where do you want to go?</option>
                <option value="Bali">Bali</option>
                <option value="Goa">Goa</option>
                <option value="Manali">Manali</option>
                <option value="Paris">Paris</option>
                <option value="Dubai">Dubai</option>
                <option value="Other">Other</option>
              </select>

              {errors.destination && (
                <span className="inquiry-error">{errors.destination}</span>
              )}
            </div>

            <div className="inquiry-row">

              <div className="inquiry-field">
                <label>Travel Date *</label>

                <input
                  type="date"
                  name="travelDate"
                  min={(() => {
                    const d = new Date();
                    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                  })()}
                  value={formData.travelDate}
                  onChange={handleChange}
                  required
                />

                {errors.travelDate && (
                  <span className="inquiry-error">{errors.travelDate}</span>
                )}
              </div>

              <div className="inquiry-field">
                <label>Travelers *</label>

                <input
                  type="number"
                  name="travelers"
                  min="1"
                  placeholder="No. of people"
                  value={formData.travelers}
                  onChange={handleChange}
                />

                {errors.travelers && (
                  <span className="inquiry-error">{errors.travelers}</span>
                )}
              </div>

            </div>

            <div className="inquiry-field">
              <label>Your Message *</label>

              <textarea
                name="message"
                rows="3"
                placeholder="Tell us about your dream trip..."
                value={formData.message}
                onChange={handleChange}
              />

              {errors.message && (
                <span className="inquiry-error">{errors.message}</span>
              )}
            </div>

            <button type="submit" className="inquiry-submit">
              Send Inquiry <span>→</span>
            </button>

          </form>

          <div className="inquiry-note">
            ✦ Let's turn your travel dreams into reality.
          </div>

        </div>

      </div>

    </div>
  );
}

export default Contact;
