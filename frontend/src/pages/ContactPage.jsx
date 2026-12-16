import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import emailjs from "@emailjs/browser";
import SEO from "../components/SEO";

// Fix for default marker icons in Leaflet
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Map configuration (Marathahalli, Bangalore, Karnataka)
const MAP_CENTER = [12.9561, 77.7019];
const MAP_ZOOM = 15;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const mapRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return;

    let leafletMap = null;
    const timer = setTimeout(() => {
      if (!mapRef.current) return;
      leafletMap = L.map(mapRef.current, {
        center: MAP_CENTER,
        zoom: MAP_ZOOM,
        zoomControl: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(leafletMap);

      L.marker(MAP_CENTER, { icon: DefaultIcon })
        .addTo(leafletMap)
        .bindPopup("Amar's Location - Marathahalli, Bangalore");

      leafletMap.invalidateSize();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (leafletMap) {
        leafletMap.remove();
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setErrorMessage("");
    setIsSubmitted(false);

    const serviceId = "service_synikh8";
    const options = { publicKey: "JjoKUBk7VSjDSt53T" };

    try {
      // Send the message to Amar
      const result = await emailjs.send(
        serviceId,
        "template_contact_me",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        options,
      );
      console.log("Email sent successfully:", result.text);

      setIsSubmitted(true);
      const submittedData = { ...formData };
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 4000);

      // Pause briefly to avoid EmailJS 1 req/sec rate limit on auto-reply
      try {
        await new Promise((resolve) => setTimeout(resolve, 1100));
        await emailjs.send(
          serviceId,
          "template_auto_reply",
          {
            user_name: submittedData.name,
            user_email: submittedData.email,
            message: submittedData.message,
          },
          options,
        );
      } catch (autoReplyError) {
        console.warn("Auto-reply failed:", autoReplyError?.text || autoReplyError);
      }
    } catch (error) {
      const reason = error?.text || error?.message || "Unknown error";
      console.error("Message failed to send:", reason, error);
      setErrorMessage(
        `Could not send message (${reason}). You can email me directly at amarpatra932@gmail.com.`,
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <SEO
        title="Contact | Amar Patra – Hire a React Native & Full Stack Developer"
        description="Get in touch with Amar Patra for freelance projects, job opportunities, or collaborations. React Native & MERN Stack Developer based in Marathahalli, Bangalore, India."
        url="https://amarpatra.vercel.app/contact"
      />
      {/* Main Content */}
      <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header Section */}
          <div className="text-center mb-16 mt-4 lg:mt-10">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold text-white sm:text-5xl mb-4"
            >
              Get in Touch
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-200 max-w-2xl mx-auto"
            >
              Have a project in mind or want to collaborate? Drop me a message.
            </motion.p>
          </div>

          {/* Contact Form and Info Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12  rounded-xl px-7 py-10">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden p-8 border border-white/20"
            >
              <h2 className="text-2xl font-semibold text-white mb-6">
                Send me a message
              </h2>

              {isSubmitted && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-green-500/20 border border-green-400 text-green-100 px-4 py-3 rounded mb-6"
                >
                  Thank you! Your message has been sent.
                </motion.div>
              )}

              {errorMessage && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-red-500/20 border border-red-400 text-red-100 px-4 py-3 rounded mb-6 text-sm"
                >
                  {errorMessage}{" "}
                  <a
                    href="mailto:amarpatra932@gmail.com"
                    className="underline font-medium text-white"
                  >
                    Open mail app
                  </a>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-200 mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-200 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-200 mb-1"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: isSending ? 1 : 1.02 }}
                  whileTap={{ scale: isSending ? 1 : 0.98 }}
                  type="submit"
                  disabled={isSending}
                  className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg shadow hover:shadow-md transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <FiSend className="mr-2" />
                  {isSending ? "Sending..." : "Send Message"}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden p-8 border border-white/20">
                <h2 className="text-2xl font-semibold text-white mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 bg-white/20 p-3 rounded-full text-white">
                      <FiMail className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-white">Email</h3>
                      <p className="text-gray-200">amarpatra932@gmail.com</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 bg-white/20 p-3 rounded-full text-white">
                      <FiPhone className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-white">Phone</h3>
                      <p className="text-gray-200">+91 8927426099</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 bg-white/20 p-3 rounded-full text-white">
                      <FiMapPin className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-white">
                        Location
                      </h3>
                      <p className="text-gray-200">
                        Marathahalli, Bangalore, Karnataka
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden p-8 border border-white/20">
                <h2 className="text-2xl font-semibold text-white mb-6">
                  Connect With Me
                </h2>
                <div className="flex space-x-4">
                  <motion.a
                    whileHover={{ y: -3, scale: 1.05 }}
                    href="https://www.linkedin.com/in/amarpatra/"
                    className="bg-white/20 p-4 rounded-full text-white hover:bg-blue-600 transition-colors duration-300"
                  >
                    <FaLinkedin className="h-6 w-6" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -3, scale: 1.05 }}
                    href="https://github.com/Amar-H-G"
                    className="bg-white/20 p-4 rounded-full text-white hover:bg-gray-700 transition-colors duration-300"
                  >
                    <FaGithub className="h-6 w-6" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -3, scale: 1.05 }}
                    href="https://x.com/amarpatra89?t=QQAgWJ04jucV95_oK4iG4Q&s=03"
                    className="bg-white/20 p-4 rounded-full text-white hover:bg-sky-500 transition-colors duration-300"
                  >
                    <FaTwitter className="h-6 w-6" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              Find Us
            </h2>
            <div className="relative bg-white/10 backdrop-blur-lg rounded-xl shadow-xl overflow-hidden border border-white/20">
              <div
                ref={mapRef}
                className="h-96 w-full z-0"
                style={{
                  minHeight: "400px",
                  backgroundColor: "rgba(0, 0, 0, 0.5)",
                }}
              />
              <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
                <FiMapPin className="inline mr-1" />
                <span>Marathahalli, Bangalore, Karnataka</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
