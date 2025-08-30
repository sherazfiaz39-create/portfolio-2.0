import React from "react";
import Particle from "../Particle";
// import { emailjs } from "emailjs-com"; // Changed from "emailJ-com"
import { AiOutlinePhone, AiOutlineMail } from "react-icons/ai";
import { GoLocation } from "react-icons/go";

const PURPLE_COLOR = "#9c4fff";

const boxStyle = {
  background: "inherit",
  padding: 24,
  borderRadius: 12,
  border: `2px solid ${PURPLE_COLOR}`,
  cursor: "pointer",
  color: "#fff",
  transition: "all 0.3s ease",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 8,
  background: "#12121a",
  color: "#ddd",
  border: "1px solid #333",
  boxSizing: "border-box",
  transition: "all 0.3s ease",
};

const buttonStyle = {
  padding: "10px 18px",
  borderRadius: 999,
  border: "none",
  background: PURPLE_COLOR,
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer",
  transition: "all 0.3s ease",
};

export default function DebugContact() {
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        e.target,
        "YOUR_USER_ID"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          e.target.reset();
        },
        () => {
          alert("Failed to send message. Please try again.");
        }
      );
  };

  const handleHover = (e) => {
    e.currentTarget.style.border = `4px solid ${PURPLE_COLOR}`;
    e.currentTarget.style.boxShadow = `0 0 25px ${PURPLE_COLOR}88`;
  };
  const handleLeave = (e) => {
    e.currentTarget.style.border = `2px solid ${PURPLE_COLOR}`;
    e.currentTarget.style.boxShadow = "none";
  };
  const handleInputHover = (e) => {
    e.currentTarget.style.border = `3px solid ${PURPLE_COLOR}`;
    e.currentTarget.style.boxShadow = `0 0 20px ${PURPLE_COLOR}88`;
  };
  const handleInputLeave = (e) => {
    e.currentTarget.style.border = "1px solid #333";
    e.currentTarget.style.boxShadow = "none";
  };
  const handleButtonHover = (e) => {
    e.currentTarget.style.background = "#6e2aff";
    e.currentTarget.style.transform = "scale(1.08)";
  };
  const handleButtonLeave = (e) => {
    e.currentTarget.style.background = PURPLE_COLOR;
    e.currentTarget.style.transform = "scale(1)";
  };

  return (
    <div
      style={{
        position: "relative",
        color: "#fff",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        overflow: "hidden",
      }}
    >
      <Particle />

      <div
        style={{
          maxWidth: 1100,
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: 32,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Form Section */}
        <form
          onSubmit={sendEmail}
          style={boxStyle}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <input
              style={inputStyle}
              placeholder="First name"
              name="first_name"
              required
              onMouseEnter={handleInputHover}
              onMouseLeave={handleInputLeave}
            />
            <input
              style={inputStyle}
              placeholder="Last name"
              name="last_name"
              required
              onMouseEnter={handleInputHover}
              onMouseLeave={handleInputLeave}
            />
          </div>

          <input
            style={{ ...inputStyle, marginBottom: 12 }}
            placeholder="Email address"
            name="user_email"
            required
            onMouseEnter={handleInputHover}
            onMouseLeave={handleInputLeave}
          />
          <input
            style={{ ...inputStyle, marginBottom: 12 }}
            placeholder="Phone number"
            name="user_phone"
            onMouseEnter={handleInputHover}
            onMouseLeave={handleInputLeave}
          />
          <textarea
            style={{ ...inputStyle, minHeight: 120, resize: "none" }}
            placeholder="Message"
            name="message"
            required
            onMouseEnter={handleInputHover}
            onMouseLeave={handleInputLeave}
          ></textarea>

          <div style={{ marginTop: 14, textAlign: "center" }}>
            <button
              type="submit"
              style={buttonStyle}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              Send message
            </button>
          </div>
        </form>

        {/* Contact Info Section */}
        <div
          style={{
            ...boxStyle,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            minHeight: "100%",
          }}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                justifyContent: "center",
              }}
            >
              <AiOutlinePhone color={PURPLE_COLOR} size={22} />
              <div>
                <strong>Phone</strong>
                <div>(+92) 3247475525</div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                justifyContent: "center",
              }}
            >
              <AiOutlineMail color={PURPLE_COLOR} size={22} />
              <div>
                <strong>Email</strong>
                <div>sharazkulyar@gmail.com</div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                justifyContent: "center",
              }}
            >
              <GoLocation color={PURPLE_COLOR} size={22} />
              <div>
                <strong>Address</strong>
                <div>Bhawalpur, Pakistan</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive CSS */}
      <style jsx>{`
        @media (max-width: 1024px) {
          div[style*='grid-template-columns: 1fr 380px'] {
            grid-template-columns: 1fr !important;
          }
          div[style*='grid-template-columns: 1fr 1fr'] {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 768px) {
          div[style*='grid-template-columns: 1fr 380px'] {
            gap: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
