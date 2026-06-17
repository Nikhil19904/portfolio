import React, { useState, useEffect } from "react";
import API from "../api";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWhatsapp,
  FaLinkedin,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("contactForm");
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("contactForm", JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    let err = {};

    if (!formData.name.trim()) err.name = "Name required";

    if (!/\S+@\S+\.\S+/.test(formData.email))
      err.email = "Valid email required";

    if (!formData.message.trim()) err.message = "Message required";

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus("sending");

    try {
      await API.post("/api/contact", formData);

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      localStorage.removeItem("contactForm");
    } catch (err) {
      console.log(err);
      setStatus("error");
    }
  };

  return (
    <div
      className="
relative min-h-screen 
flex items-center justify-center
overflow-hidden
bg-[#050014]
px-6 py-20
"
    >
      {/* Background Glow */}

      <div
        className="
absolute w-[400px] h-[400px]
bg-purple-600/30
rounded-full
blur-[120px]
top-10 left-10
"
      />

      <div
        className="
absolute w-[350px] h-[350px]
bg-cyan-500/20
rounded-full
blur-[120px]
bottom-10 right-10
"
      />

      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="
w-full max-w-xl
relative
bg-white/10
backdrop-blur-2xl
border border-white/20
rounded-3xl
shadow-2xl
p-8
"
      >
        <h1
          className="
text-4xl
font-bold
text-center
text-white
mb-2
"
        >
          Let's Connect 🚀
        </h1>

        <p
          className="
text-center
text-gray-400
mb-8
"
        >
          Have a project or opportunity? Drop me a message.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="
w-full
bg-black/30
border
border-white/20
rounded-xl
px-5 py-3
text-white
outline-none
focus:border-cyan-400
transition
"
          />

          {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="
w-full
bg-black/30
border
border-white/20
rounded-xl
px-5 py-3
text-white
outline-none
focus:border-purple-400
transition
"
          />

          {errors.email && (
            <p className="text-red-400 text-sm">{errors.email}</p>
          )}

          <textarea
            rows="5"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            className="
w-full
bg-black/30
border
border-white/20
rounded-xl
px-5 py-3
text-white
outline-none
focus:border-pink-400
resize-none
transition
"
          />

          {errors.message && (
            <p className="text-red-400 text-sm">{errors.message}</p>
          )}

          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            disabled={status === "sending"}
            className="
w-full
py-3
rounded-xl
bg-gradient-to-r
from-cyan-400
via-purple-500
to-pink-500
text-white
font-bold
flex
justify-center
items-center
gap-3
shadow-lg
"
          >
            {status === "sending" ? (
              "Sending..."
            ) : (
              <>
                Send Message
                <FaPaperPlane />
              </>
            )}
          </motion.button>
        </form>

        <AnimatePresence>
          {status === "success" && (
            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              className="
text-green-400
text-center
mt-5
"
            >
              ✅ Message Sent Successfully
            </motion.p>
          )}

          {status === "error" && (
            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              className="
text-red-400
text-center
mt-5
"
            >
              ❌ Something went wrong
            </motion.p>
          )}
        </AnimatePresence>

        <div
          className="
flex
justify-center
gap-4
mt-8
"
        >
          <a
            href="https://wa.me/919910960074"
            className="
p-4
rounded-full
bg-green-500/20
text-green-400
hover:scale-110
transition
"
          >
            <FaWhatsapp size={25} />
          </a>

          <a
            href="mailto:youremail@example.com"
            className="
p-4
rounded-full
bg-blue-500/20
text-blue-400
hover:scale-110
transition
"
          >
            <FaEnvelope size={25} />
          </a>

          <a
            href="https://linkedin.com/in/yourprofile"
            className="
p-4
rounded-full
bg-indigo-500/20
text-indigo-400
hover:scale-110
transition
"
          >
            <FaLinkedin size={25} />
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
