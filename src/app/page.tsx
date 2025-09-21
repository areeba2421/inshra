"use client";
import { motion } from "framer-motion";

export default function Mall() {
  return (
    <div className="bg-gray-900 text-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-gray-900/70 backdrop-blur-md shadow-md z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          {/* Mall Logo / Monogram */}
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
            SM
          </h1>
          <ul className="flex gap-6 text-gray-200 font-medium">
            <li><a href="#home" className="hover:text-pink-400">Home</a></li>
            <li><a href="#about" className="hover:text-pink-400">About</a></li>
            <li><a href="#shops" className="hover:text-pink-400">Shops</a></li>
            <li><a href="#food" className="hover:text-pink-400">Food Court</a></li>
            <li><a href="#fun" className="hover:text-pink-400">Entertainment</a></li>
            <li><a href="#contact" className="hover:text-pink-400">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center relative bg-[url('https://source.unsplash.com/1600x900/?shopping,mall')] bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-6xl font-extrabold mb-4 text-white drop-shadow-lg">
            Shopping Mall
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            The ultimate destination for shopping, dining, and entertainment 🏬✨
          </p>
          <a
            href="#shops"
            className="mt-6 inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            Explore Mall
          </a>
        </motion.div>
      </section>

      {/* About Mall */}
      <section id="about" className="py-20 text-center container mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-6 text-pink-400"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          About Our Mall
        </motion.h2>
        <p className="mb-10 text-gray-300 max-w-2xl mx-auto">
          Our Shopping Mall is a hub of fashion, food, and entertainment.  
          With international brands, luxury outlets, food courts, and cinemas — it’s the one-stop destination for everyone!
        </p>
        <motion.img
          src="https://source.unsplash.com/1200x600/?mall,building"
          alt="Mall Building"
          className="rounded-xl shadow-2xl mx-auto hover:scale-105 transition-transform"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </section>

      {/* Shops / Fashion */}
      <section id="shops" className="py-20 container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-yellow-400">Fashion & Brands</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Zara", img: "https://source.unsplash.com/400x300/?fashion,clothes" },
            { title: "Nike", img: "https://source.unsplash.com/400x300/?shoes,nike" },
            { title: "H&M", img: "https://source.unsplash.com/400x300/?shopping,fashion" },
          ].map((shop, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg hover:shadow-pink-500/50 hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <img src={shop.img} alt={shop.title} className="rounded-lg mb-4 mx-auto" />
              <h3 className="text-2xl font-semibold">{shop.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Food Court */}
      <section id="food" className="py-20 bg-gray-800 text-center">
        <h2 className="text-4xl font-bold mb-12 text-green-400">Food Court</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "McDonald's", img: "https://source.unsplash.com/400x300/?burger,fastfood" },
            { title: "Starbucks", img: "https://source.unsplash.com/400x300/?coffee,starbucks" },
            { title: "Pizza Hut", img: "https://source.unsplash.com/400x300/?pizza" },
          ].map((food, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg hover:shadow-green-400/50 hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <img src={food.img} alt={food.title} className="rounded-lg mb-4 mx-auto" />
              <h3 className="text-2xl font-semibold">{food.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Entertainment */}
      <section id="fun" className="py-20 text-center container mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-blue-400">Entertainment</h2>
        <p className="mb-8 text-gray-300 max-w-2xl mx-auto">
          Watch the latest movies in our modern cinemas or enjoy games with family and friends 🎥🎮
        </p>
        <motion.img
          src="https://source.unsplash.com/1200x600/?cinema,movies"
          alt="Cinema"
          className="rounded-xl shadow-2xl mx-auto hover:scale-105 transition-transform"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-r from-pink-600 to-yellow-500 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="mb-8">Have questions? Reach out to our mall management.</p>
        <motion.form
          className="max-w-lg mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-pink-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-pink-400"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-pink-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-yellow-400 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center p-4">
        © {new Date().getFullYear()} Shopping Mall | All Rights Reserved 🏬
      </footer>
    </div>
  );
}
