import React from "react";

export default function Contact() {
  return (
    <section className="bg-[#FAFAF8] py-10 min-h-[80vh]">
      <div className="container mx-auto max-w-3xl bg-white shadow-sm rounded-lg p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4 text-center">
          🌿 Ayushyaa Foods &amp; Naturals
        </h1>
        <p className="text-center text-gray-600 mb-8">
          We’d love to hear from you! Reach out using the details below.
        </p>

        <div className="space-y-4 text-gray-700 text-sm md:text-base">
          <p>
            <span className="font-semibold">📍 Address:</span> <br />
            8-3-231/C/147, Sri Krishna Nagar, Yusufguda Basthi, Hyderabad – 500045
          </p>

          <p>
            <span className="font-semibold">📞 WhatsApp / Call:</span>{" "}
            <a
              href="https://wa.me/919949349934"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:underline"
            >
              +91 99493 49934
            </a>
          </p>

          <p>
            <span className="font-semibold">📧 Email:</span>{" "}
            <a
              href="mailto:ayushyaafoods@gmail.com"
              className="text-blue-600 hover:underline"
            >
              ayushyaafoods@gmail.com
            </a>
          </p>

          <p>
            <span className="font-semibold">📸 Instagram:</span>{" "}
            <a
              href="https://instagram.com/ayushyaa_foods"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:underline"
            >
              @ayushyaa_foods
            </a>
          </p>
        </div>

        <div className="mt-8">
          <iframe
            title="Ayushyaa Foods Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7346048591273!2d78.43433137488912!3d17.423765283481456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f41b7d0ff7%3A0x8dfd873e3e1de41e!2sSri%20Krishna%20Nagar%2C%20Yousufguda%2C%20Hyderabad%2C%20Telangana%20500045!5e0!3m2!1sen!2sin!4v1731084000000!5m2!1sen!2sin"
            className="w-full h-64 md:h-80 border-0 rounded-lg"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
