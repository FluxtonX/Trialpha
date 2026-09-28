import React, { useState } from "react";
import { ChevronDown, Phone, Mail, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import navData from "../../utils/navdata.jsx"; // Adjust the import path as necessary
import { FaLessThan } from "react-icons/fa";
const ModernNavbarSystem = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const handleMouseEnter = (index) => {
    if (navData.mainNav[index].hasDropdown) {
      setActiveDropdown(index);
    }
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <>
      <div className="bg-[#171717] text-gray-200 py-2 px-4 border-b border-primary/20">
        <div className="max-w-7xl mx-auto flex justify-end items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <Phone size={16} className="text-primary" />
            <a href={`tel:${navData.topBar.phone}`} className="hover:text-primary transition-colors">{navData.topBar.phone}</a>
          </div>
          <div className="flex items-center space-x-2">
            <Mail size={16} className="text-primary" />
            <a href={`mailto:${navData.topBar.email}`} className="hover:text-primary transition-colors">{navData.topBar.email}</a>
          </div>
        </div>
      </div>
      <div className="w-full sticky top-0 z-50">
        {/* Main Navigation */}
        <nav className="bg-white/95 backdrop-blur-sm shadow-md border-b border-[#E6E0D5] relative">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16 md:h-20">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Link to="/" className="flex items-center gap-3 group">
                  <img
                    src="/trialpha.jpeg"
                    alt="TriAlpha Logo"
                    className="h-10 md:h-12 w-auto object-contain rounded-md shadow-sm border border-[#E6E0D5]"
                  />
                  <div className="flex flex-col">
                    <span className="text-xl md:text-2xl font-bold tracking-tight text-[#171717] group-hover:text-primary transition-colors">
                      Tri<span className="text-primary">Alpha</span>
                    </span>
                    <span className="text-[10px] tracking-wider text-[#6B6B6B] font-semibold uppercase -mt-1">
                      Services Ltd
                    </span>
                  </div>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  {navData.mainNav.map((item, index) => (
                    <div
                      key={index}
                      className="relative"
                      onMouseEnter={() => handleMouseEnter(index)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.isButton ? (
                        <Link
                          to={item.href}
                          className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow"
                        >
                          {item.name}
                        </Link>
                      ) : item.hasDropdown ? (
                        <button
                          type="button"
                          className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors duration-200 text-gray-700 hover:text-primary focus:outline-none ${
                            activeDropdown === index
                              ? "bg-primary-light text-primary font-bold"
                              : ""
                          }`}
                          onClick={() => handleDropdownToggle(index)}
                        >
                          {item.name}
                          <ChevronDown
                            size={16}
                            className={`ml-1 transition-transform duration-200 ${
                              activeDropdown === index ? "rotate-180 text-primary" : ""
                            }`}
                          />
                        </button>
                      ) : (
                        <Link
                          to={item.href}
                          className={`px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors duration-200 text-gray-700 hover:text-primary ${
                            location.pathname === item.href
                              ? "bg-primary-light text-primary font-bold"
                              : ""
                          }`}
                        >
                          {item.name}
                        </Link>
                      )}

                      {/* Dropdown Menu */}
                      {item.hasDropdown && activeDropdown === index && (
                        <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-lg border border-[#E6E0D5] z-50">
                          <div className="py-1">
                            {item.dropdownItems.map(
                              (dropdownItem, dropdownIndex) => (
                                <Link
                                  key={dropdownIndex}
                                  to={`${item.href}/${dropdownItem.slug}`}
                                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-light hover:text-primary transition-colors duration-200"
                                >
                                  {dropdownItem.name}
                                </Link>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-[#E6E0D5]">
                  {navData.mainNav.map((item, index) => (
                    <div key={index}>
                      {item.hasDropdown ? (
                        <button
                          type="button"
                          className={`w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center justify-between transition-colors duration-200 ${
                            activeDropdown === index
                              ? "bg-primary-light text-primary font-bold"
                              : "text-gray-700 hover:text-primary hover:bg-primary-light"
                          }`}
                          onClick={() => handleDropdownToggle(index)}
                        >
                          {item.name}
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              activeDropdown === index ? "rotate-180 text-primary" : ""
                            }`}
                          />
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={`w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center justify-between transition-colors duration-200 ${
                            item.isButton
                              ? "bg-primary text-white hover:bg-primary-hover font-semibold"
                              : `${
                                  location.pathname === item.href
                                    ? "bg-primary-light text-primary font-bold"
                                    : "text-gray-700 hover:text-primary hover:bg-primary-light"
                                }`
                          }`}
                          onClick={() => {
                            if (!item.isButton) {
                              window.location.href = item.href;
                            }
                          }}
                        >
                          {item.name}
                        </button>
                      )}

                      {/* Mobile Dropdown */}
                      {item.hasDropdown && activeDropdown === index && (
                        <div className="pl-4 space-y-1">
                          {item.dropdownItems.map(
                            (dropdownItem, dropdownIndex) => (
                              <Link
                                key={dropdownIndex}
                                to={`${item.href}/${dropdownItem.slug}`}
                                className="block px-3 py-2 text-sm text-gray-600 hover:text-primary hover:bg-primary-light rounded-md transition-colors duration-200"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {dropdownItem.name}
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
    </>
  );
};

export default ModernNavbarSystem;
