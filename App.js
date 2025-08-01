import { Home, Building2, GraduationCap, Compass, Menu, X, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const services = [{
    icon: /*#__PURE__*/_jsx(Building2, {
      className: "w-12 h-12 text-blue-600"
    }),
    title: "Construction & Housing",
    description: "Premium construction services and luxury housing developments with modern designs and sustainable materials.",
    features: ["Residential Construction", "Commercial Buildings", "Luxury Housing", "Renovation Services"]
  }, {
    icon: /*#__PURE__*/_jsx(Compass, {
      className: "w-12 h-12 text-green-600"
    }),
    title: "Geological Exploration",
    description: "Advanced geological surveys and exploration services for mining, construction, and environmental assessment.",
    features: ["Mineral Exploration", "Geotechnical Surveys", "Environmental Assessment", "Resource Mapping"]
  }, {
    icon: /*#__PURE__*/_jsx(GraduationCap, {
      className: "w-12 h-12 text-purple-600"
    }),
    title: "Education & Schools",
    description: "Modern educational facilities and comprehensive school programs focusing on STEM and holistic development.",
    features: ["K-12 Education", "STEM Programs", "Vocational Training", "Educational Facilities"]
  }];
  const projects = [{
    image: "https://placehold.co/400x300/4f46e5/ffffff?text=Modern+Housing+Complex",
    title: "Skyline Residences",
    category: "Construction",
    description: "A 50-unit luxury apartment complex with sustainable design features and smart home technology."
  }, {
    image: "https://placehold.co/400x300/059669/ffffff?text=Geological+Survey",
    title: "Mineral Discovery Project",
    category: "Exploration",
    description: "Comprehensive geological survey that identified valuable mineral deposits in the northern region."
  }, {
    image: "https://placehold.co/400x300/7c3aed/ffffff?text=Modern+School",
    title: "Future Leaders Academy",
    category: "Education",
    description: "State-of-the-art educational facility with advanced STEM labs and sports complex."
  }];
  return /*#__PURE__*/_jsxs("div", {
    className: "min-h-screen bg-gray-50",
    children: [/*#__PURE__*/_jsx("header", {
      className: "bg-white shadow-lg sticky top-0 z-50",
      children: /*#__PURE__*/_jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "flex justify-between items-center py-4",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex items-center",
            children: [/*#__PURE__*/_jsx("div", {
              className: "w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center",
              children: /*#__PURE__*/_jsx(Home, {
                className: "w-6 h-6 text-white"
              })
            }), /*#__PURE__*/_jsx("span", {
              className: "ml-3 text-2xl font-bold text-gray-900",
              children: "Global Horizon Group"
            })]
          }), /*#__PURE__*/_jsxs("nav", {
            className: "hidden md:flex space-x-8",
            children: [/*#__PURE__*/_jsx("a", {
              href: "#home",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium",
              children: "Home"
            }), /*#__PURE__*/_jsx("a", {
              href: "#services",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium",
              children: "Services"
            }), /*#__PURE__*/_jsx("a", {
              href: "#projects",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium",
              children: "Projects"
            }), /*#__PURE__*/_jsx("a", {
              href: "#about",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium",
              children: "About"
            }), /*#__PURE__*/_jsx("a", {
              href: "#contact",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium",
              children: "Contact"
            })]
          }), /*#__PURE__*/_jsx("button", {
            className: "md:hidden",
            onClick: () => setIsMenuOpen(!isMenuOpen),
            children: isMenuOpen ? /*#__PURE__*/_jsx(X, {
              className: "w-6 h-6"
            }) : /*#__PURE__*/_jsx(Menu, {
              className: "w-6 h-6"
            })
          })]
        }), isMenuOpen && /*#__PURE__*/_jsx("div", {
          className: "md:hidden bg-white border-t border-gray-200 py-4",
          children: /*#__PURE__*/_jsxs("nav", {
            className: "flex flex-col space-y-4",
            children: [/*#__PURE__*/_jsx("a", {
              href: "#home",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium px-4",
              children: "Home"
            }), /*#__PURE__*/_jsx("a", {
              href: "#services",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium px-4",
              children: "Services"
            }), /*#__PURE__*/_jsx("a", {
              href: "#projects",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium px-4",
              children: "Projects"
            }), /*#__PURE__*/_jsx("a", {
              href: "#about",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium px-4",
              children: "About"
            }), /*#__PURE__*/_jsx("a", {
              href: "#contact",
              className: "text-gray-700 hover:text-blue-600 transition-colors font-medium px-4",
              children: "Contact"
            })]
          })
        })]
      })
    }), /*#__PURE__*/_jsxs("section", {
      id: "home",
      className: "relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white",
      children: [/*#__PURE__*/_jsx("div", {
        className: "absolute inset-0 bg-black opacity-20"
      }), /*#__PURE__*/_jsx("div", {
        className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24",
        children: /*#__PURE__*/_jsxs("div", {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("h1", {
              className: "text-4xl md:text-6xl font-bold mb-6 leading-tight",
              children: "Building the Future Across Industries"
            }), /*#__PURE__*/_jsx("p", {
              className: "text-xl mb-8 text-blue-100 leading-relaxed",
              children: "Comprehensive solutions in construction, housing, geological exploration, and education. We're committed to excellence, innovation, and sustainable development."
            }), /*#__PURE__*/_jsxs("div", {
              className: "flex flex-col sm:flex-row gap-4",
              children: [/*#__PURE__*/_jsx("button", {
                className: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors",
                children: "Explore Our Services"
              }), /*#__PURE__*/_jsx("button", {
                className: "bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-semibold px-8 py-3 rounded-lg transition-colors",
                children: "Contact Us"
              })]
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "relative",
            children: [/*#__PURE__*/_jsx("img", {
              src: "https://placehold.co/600x400/6366f1/ffffff?text=Integrated+Development",
              alt: "Integrated Development",
              className: "rounded-lg shadow-2xl"
            }), /*#__PURE__*/_jsxs("div", {
              className: "absolute -bottom-6 -right-6 bg-white text-gray-900 p-6 rounded-lg shadow-xl",
              children: [/*#__PURE__*/_jsx("div", {
                className: "text-3xl font-bold",
                children: "25+"
              }), /*#__PURE__*/_jsx("div", {
                className: "text-sm text-gray-600",
                children: "Years of Excellence"
              })]
            })]
          })]
        })
      })]
    }), /*#__PURE__*/_jsx("section", {
      id: "services",
      className: "py-20 bg-white",
      children: /*#__PURE__*/_jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "text-center mb-16",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4",
            children: "Our Comprehensive Services"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-xl text-gray-600 max-w-3xl mx-auto",
            children: "We offer integrated solutions across multiple sectors, combining expertise in construction, geological sciences, and education to deliver exceptional results."
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-3 gap-8",
          children: services.map((service, index) => /*#__PURE__*/_jsxs("div", {
            className: "bg-gray-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300",
            children: [/*#__PURE__*/_jsx("div", {
              className: "mb-6",
              children: service.icon
            }), /*#__PURE__*/_jsx("h3", {
              className: "text-2xl font-bold text-gray-900 mb-4",
              children: service.title
            }), /*#__PURE__*/_jsx("p", {
              className: "text-gray-600 mb-6 leading-relaxed",
              children: service.description
            }), /*#__PURE__*/_jsx("ul", {
              className: "space-y-2",
              children: service.features.map((feature, featureIndex) => /*#__PURE__*/_jsxs("li", {
                className: "flex items-center text-gray-700",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "w-2 h-2 bg-blue-600 rounded-full mr-3"
                }), feature]
              }, featureIndex))
            }), /*#__PURE__*/_jsxs("button", {
              className: "mt-6 text-blue-600 hover:text-blue-800 font-semibold transition-colors flex items-center",
              children: ["Learn More ", /*#__PURE__*/_jsx("svg", {
                className: "w-4 h-4 ml-2",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                children: /*#__PURE__*/_jsx("path", {
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeWidth: 2,
                  d: "M9 5l7 7-7 7"
                })
              })]
            })]
          }, index))
        })]
      })
    }), /*#__PURE__*/_jsx("section", {
      id: "projects",
      className: "py-20 bg-gray-100",
      children: /*#__PURE__*/_jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "text-center mb-16",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4",
            children: "Featured Projects"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-xl text-gray-600 max-w-3xl mx-auto",
            children: "Explore our diverse portfolio of successful projects across various industries, showcasing our expertise and commitment to quality."
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-3 gap-8",
          children: projects.map((project, index) => /*#__PURE__*/_jsxs("div", {
            className: "bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300",
            children: [/*#__PURE__*/_jsx("img", {
              src: project.image,
              alt: project.title,
              className: "w-full h-48 object-cover"
            }), /*#__PURE__*/_jsxs("div", {
              className: "p-6",
              children: [/*#__PURE__*/_jsx("div", {
                className: "flex items-center mb-2",
                children: /*#__PURE__*/_jsx("span", {
                  className: "bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded",
                  children: project.category
                })
              }), /*#__PURE__*/_jsx("h3", {
                className: "text-xl font-bold text-gray-900 mb-2",
                children: project.title
              }), /*#__PURE__*/_jsx("p", {
                className: "text-gray-600 mb-4",
                children: project.description
              }), /*#__PURE__*/_jsx("button", {
                className: "text-blue-600 hover:text-blue-800 font-semibold transition-colors",
                children: "View Details \u2192"
              })]
            })]
          }, index))
        }), /*#__PURE__*/_jsx("div", {
          className: "text-center mt-12",
          children: /*#__PURE__*/_jsx("button", {
            className: "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors",
            children: "View All Projects"
          })
        })]
      })
    }), /*#__PURE__*/_jsx("section", {
      id: "about",
      className: "py-20 bg-white",
      children: /*#__PURE__*/_jsx("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: /*#__PURE__*/_jsxs("div", {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("h2", {
              className: "text-3xl md:text-4xl font-bold text-gray-900 mb-6",
              children: "About Global Horizon Group"
            }), /*#__PURE__*/_jsx("p", {
              className: "text-lg text-gray-600 mb-6 leading-relaxed",
              children: "Founded in 1998, Global Horizon Group has established itself as a leader in integrated development solutions. Our multidisciplinary approach combines expertise in construction, geological sciences, and education to create sustainable communities and drive innovation."
            }), /*#__PURE__*/_jsx("p", {
              className: "text-lg text-gray-600 mb-8 leading-relaxed",
              children: "With a team of over 500 professionals including engineers, geologists, architects, and educators, we deliver comprehensive solutions that address the complex challenges of modern development."
            }), /*#__PURE__*/_jsxs("div", {
              className: "grid grid-cols-2 gap-6",
              children: [/*#__PURE__*/_jsxs("div", {
                className: "text-center",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "text-3xl font-bold text-blue-600 mb-2",
                  children: "150+"
                }), /*#__PURE__*/_jsx("div", {
                  className: "text-gray-600",
                  children: "Projects Completed"
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "text-center",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "text-3xl font-bold text-green-600 mb-2",
                  children: "25+"
                }), /*#__PURE__*/_jsx("div", {
                  className: "text-gray-600",
                  children: "Years of Experience"
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "text-center",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "text-3xl font-bold text-purple-600 mb-2",
                  children: "8"
                }), /*#__PURE__*/_jsx("div", {
                  className: "text-gray-600",
                  children: "Countries Served"
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "text-center",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "text-3xl font-bold text-orange-600 mb-2",
                  children: "500+"
                }), /*#__PURE__*/_jsx("div", {
                  className: "text-gray-600",
                  children: "Team Members"
                })]
              })]
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "relative",
            children: [/*#__PURE__*/_jsx("img", {
              src: "https://placehold.co/600x400/3730a3/ffffff?text=Team+Collaboration",
              alt: "Team Collaboration",
              className: "rounded-lg shadow-2xl"
            }), /*#__PURE__*/_jsxs("div", {
              className: "absolute -bottom-6 -left-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg shadow-xl",
              children: [/*#__PURE__*/_jsx("div", {
                className: "text-sm font-semibold mb-1",
                children: "Our Mission"
              }), /*#__PURE__*/_jsx("div", {
                className: "text-sm",
                children: "To create sustainable, innovative solutions that transform communities and empower future generations."
              })]
            })]
          })]
        })
      })
    }), /*#__PURE__*/_jsx("section", {
      id: "contact",
      className: "py-20 bg-gradient-to-br from-blue-900 to-indigo-900 text-white",
      children: /*#__PURE__*/_jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "text-center mb-16",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-3xl md:text-4xl font-bold mb-4",
            children: "Get In Touch"
          }), /*#__PURE__*/_jsx("p", {
            className: "text-xl text-blue-100 max-w-3xl mx-auto",
            children: "Ready to start your next project? Contact our team to discuss your requirements and discover how we can help you achieve your goals."
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-12",
          children: [/*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("h3", {
              className: "text-2xl font-bold mb-6",
              children: "Contact Information"
            }), /*#__PURE__*/_jsxs("div", {
              className: "space-y-6",
              children: [/*#__PURE__*/_jsxs("div", {
                className: "flex items-start",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "bg-blue-600 p-3 rounded-lg mr-4",
                  children: /*#__PURE__*/_jsx(MapPin, {
                    className: "w-5 h-5"
                  })
                }), /*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsx("h4", {
                    className: "font-semibold text-lg",
                    children: "Headquarters"
                  }), /*#__PURE__*/_jsxs("p", {
                    className: "text-blue-100",
                    children: ["123 Development Avenue, Innovation District", /*#__PURE__*/_jsx("br", {}), "New York, NY 10001, USA"]
                  })]
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "flex items-start",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "bg-blue-600 p-3 rounded-lg mr-4",
                  children: /*#__PURE__*/_jsx(Phone, {
                    className: "w-5 h-5"
                  })
                }), /*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsx("h4", {
                    className: "font-semibold text-lg",
                    children: "Phone"
                  }), /*#__PURE__*/_jsx("p", {
                    className: "text-blue-100",
                    children: "+1 (555) 123-4567"
                  })]
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "flex items-start",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "bg-blue-600 p-3 rounded-lg mr-4",
                  children: /*#__PURE__*/_jsx(Mail, {
                    className: "w-5 h-5"
                  })
                }), /*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsx("h4", {
                    className: "font-semibold text-lg",
                    children: "Email"
                  }), /*#__PURE__*/_jsx("p", {
                    className: "text-blue-100",
                    children: "info@globalhorizongroup.com"
                  })]
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "flex items-start",
                children: [/*#__PURE__*/_jsx("div", {
                  className: "bg-blue-600 p-3 rounded-lg mr-4",
                  children: /*#__PURE__*/_jsx(Clock, {
                    className: "w-5 h-5"
                  })
                }), /*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsx("h4", {
                    className: "font-semibold text-lg",
                    children: "Business Hours"
                  }), /*#__PURE__*/_jsxs("p", {
                    className: "text-blue-100",
                    children: ["Monday - Friday: 9:00 AM - 6:00 PM", /*#__PURE__*/_jsx("br", {}), "Saturday: 10:00 AM - 4:00 PM"]
                  })]
                })]
              })]
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "bg-white rounded-xl p-8 text-gray-900",
            children: [/*#__PURE__*/_jsx("h3", {
              className: "text-2xl font-bold mb-6 text-gray-900",
              children: "Send Us a Message"
            }), /*#__PURE__*/_jsxs("form", {
              className: "space-y-6",
              children: [/*#__PURE__*/_jsxs("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
                children: [/*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsx("label", {
                    className: "block text-sm font-medium text-gray-700 mb-2",
                    children: "First Name"
                  }), /*#__PURE__*/_jsx("input", {
                    type: "text",
                    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                    placeholder: "John"
                  })]
                }), /*#__PURE__*/_jsxs("div", {
                  children: [/*#__PURE__*/_jsx("label", {
                    className: "block text-sm font-medium text-gray-700 mb-2",
                    children: "Last Name"
                  }), /*#__PURE__*/_jsx("input", {
                    type: "text",
                    className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                    placeholder: "Doe"
                  })]
                })]
              }), /*#__PURE__*/_jsxs("div", {
                children: [/*#__PURE__*/_jsx("label", {
                  className: "block text-sm font-medium text-gray-700 mb-2",
                  children: "Email"
                }), /*#__PURE__*/_jsx("input", {
                  type: "email",
                  className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  placeholder: "john.doe@example.com"
                })]
              }), /*#__PURE__*/_jsxs("div", {
                children: [/*#__PURE__*/_jsx("label", {
                  className: "block text-sm font-medium text-gray-700 mb-2",
                  children: "Service Interest"
                }), /*#__PURE__*/_jsxs("select", {
                  className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  children: [/*#__PURE__*/_jsx("option", {
                    children: "Construction & Housing"
                  }), /*#__PURE__*/_jsx("option", {
                    children: "Geological Exploration"
                  }), /*#__PURE__*/_jsx("option", {
                    children: "Education & Schools"
                  }), /*#__PURE__*/_jsx("option", {
                    children: "General Inquiry"
                  })]
                })]
              }), /*#__PURE__*/_jsxs("div", {
                children: [/*#__PURE__*/_jsx("label", {
                  className: "block text-sm font-medium text-gray-700 mb-2",
                  children: "Message"
                }), /*#__PURE__*/_jsx("textarea", {
                  rows: 4,
                  className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  placeholder: "Tell us about your project or inquiry..."
                })]
              }), /*#__PURE__*/_jsx("button", {
                type: "submit",
                className: "w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors",
                children: "Send Message"
              })]
            })]
          })]
        })]
      })
    }), /*#__PURE__*/_jsx("footer", {
      className: "bg-gray-900 text-white py-12",
      children: /*#__PURE__*/_jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-4 gap-8",
          children: [/*#__PURE__*/_jsxs("div", {
            className: "col-span-1 md:col-span-2",
            children: [/*#__PURE__*/_jsxs("div", {
              className: "flex items-center mb-4",
              children: [/*#__PURE__*/_jsx("div", {
                className: "w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center",
                children: /*#__PURE__*/_jsx(Home, {
                  className: "w-6 h-6 text-white"
                })
              }), /*#__PURE__*/_jsx("span", {
                className: "ml-3 text-2xl font-bold",
                children: "Global Horizon Group"
              })]
            }), /*#__PURE__*/_jsx("p", {
              className: "text-gray-400 mb-6 leading-relaxed",
              children: "Building sustainable communities through integrated solutions in construction, geological exploration, and education. Committed to innovation, quality, and excellence."
            }), /*#__PURE__*/_jsxs("div", {
              className: "flex space-x-4",
              children: [/*#__PURE__*/_jsx("div", {
                className: "w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer",
                children: /*#__PURE__*/_jsx("svg", {
                  className: "w-5 h-5",
                  fill: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /*#__PURE__*/_jsx("path", {
                    d: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"
                  })
                })
              }), /*#__PURE__*/_jsx("div", {
                className: "w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer",
                children: /*#__PURE__*/_jsx("svg", {
                  className: "w-5 h-5",
                  fill: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /*#__PURE__*/_jsx("path", {
                    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                  })
                })
              }), /*#__PURE__*/_jsx("div", {
                className: "w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer",
                children: /*#__PURE__*/_jsx("svg", {
                  className: "w-5 h-5",
                  fill: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /*#__PURE__*/_jsx("path", {
                    d: "M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z"
                  })
                })
              })]
            })]
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("h3", {
              className: "text-lg font-semibold mb-4",
              children: "Services"
            }), /*#__PURE__*/_jsxs("ul", {
              className: "space-y-2 text-gray-400",
              children: [/*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Construction & Housing"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Geological Exploration"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Education & Schools"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Consulting Services"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Project Management"
                })
              })]
            })]
          }), /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("h3", {
              className: "text-lg font-semibold mb-4",
              children: "Company"
            }), /*#__PURE__*/_jsxs("ul", {
              className: "space-y-2 text-gray-400",
              children: [/*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "About Us"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Our Team"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Careers"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "News & Updates"
                })
              }), /*#__PURE__*/_jsx("li", {
                children: /*#__PURE__*/_jsx("a", {
                  href: "#",
                  className: "hover:text-white transition-colors",
                  children: "Contact"
                })
              })]
            })]
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "border-t border-gray-800 mt-8 pt-8 text-center text-gray-400",
          children: /*#__PURE__*/_jsx("p", {
            children: "\xA9 2024 Global Horizon Group. All rights reserved."
          })
        })]
      })
    })]
  });
};
export default App;