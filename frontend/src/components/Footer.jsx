import Container from "./Container";
import { Facebook, Twitter, Instagram, Github, Mail } from "lucide-react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 ">
      <Container>
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-bold text-white">MyBlog</h2>
            <p className="mt-4 text-sm text-gray-400">
              Sharing thoughts, tutorials, and ideas to help you stay updated
              with technology, AI, and more.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <NavLink to="/" className="hover:text-blue-400 transition">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="hover:text-blue-400 transition">
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/blogs" className="hover:text-blue-400 transition">
                  Blogs
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className="hover:text-blue-400 transition"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-white">Categories</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  AI
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  News
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Technology
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Education
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white">Stay Updated</h3>
            <p className="mt-4 text-sm text-gray-400">
              Subscribe to our newsletter to get the latest updates.
            </p>
            <div className="flex mt-4 border">
              <input
                type="email"
                placeholder="Your email"
                className="px-3 py-2 w-full rounded-l-md outline-none"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-md text-white font-medium transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} MyBlog. All Rights Reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400">
              <Facebook />
            </a>
            <a href="#" className="hover:text-blue-400">
              <Twitter />
            </a>
            <a href="#" className="hover:text-blue-400">
              <Instagram />
            </a>
            <a href="#" className="hover:text-blue-400">
              <Github />
            </a>
            <a href="mailto:example@email.com" className="hover:text-blue-400">
              <Mail />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
