import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";
import { SiLinktree } from "react-icons/si";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2>Contact</h2>

      <p className="contact-text">
        Feel free to contact me or connect with me through the platforms below.
      </p>

      <div className="contact-container">
        <div className="contact-email">
          <FaEnvelope />

          <div>
            <h3>Email</h3>

            <a href="mailto:dritakrz1@gmail.com">dritakrz1@gmail.com</a>
          </div>
        </div>

        <div className="contact-socials">
          <a
            href="https://github.com/dritakryeziu02"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/drita-kryeziu/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://linktr.ee/dritakrz1"
            target="_blank"
            rel="noreferrer"
          >
            <SiLinktree />
          </a>

          <a
            href="https://www.instagram.com/dritakryeziu/"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </section>
  );
};
export default Contact;
