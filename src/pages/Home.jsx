import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaTools,
  FaUserGraduate,
  FaFileInvoiceDollar,
  FaHeadset,
  FaCode,
  FaCalendarCheck,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import ScrollToTopButton from "../components/Scroll_to_top";
import WhatsAppButton from "../components/whatapp_icon";
import {
  items,
  feature2,
  features,
  benefits,
  businesses,
  hardwareItems,
} from "../utils/data";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "../lib/utils";
import BlurText from "../../components/BlurText";
import SpotlightCard from "../../components/SpotlightCard";
import SplitText from "../../components/SplitText";
import { getLocalStorageSafe } from "../store/AuthStore";
import Plans from "./HomeComponents/Plans.jsx";
import { Network } from "../api/Network";

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  const userInfo = getLocalStorageSafe("userData");
  const services = [
    {
      title: "POS Installation & Setup",
      description:
        "Complete on-site or remote setup of your POS hardware & software.",
      icon: <FaTools className="text-3xl text-orange-500 mb-3" />,
    },
    {
      title: "Staff Training & Support",
      description:
        "We train your team to operate the POS confidently and efficiently.",
      icon: <FaUserGraduate className="text-3xl text-orange-500 mb-3" />,
    },
    {
      title: "Inventory & Billing Integration",
      description:
        "Sync inventory with billing to minimize errors and boost speed.",
      icon: <FaFileInvoiceDollar className="text-3xl text-orange-500 mb-3" />,
    },
    {
      title: "24/7 Technical Support",
      description:
        "Round-the-clock expert support for any technical assistance you need.",
      icon: <FaHeadset className="text-3xl text-orange-500 mb-3" />,
    },
    {
      title: "Software Customization",
      description:
        "Tailor-made features to suit your business workflow and operations.",
      icon: <FaCode className="text-3xl text-orange-500 mb-3" />,
    },
    {
      title: "Annual Maintenance Service",
      description:
        "Keep your POS system updated and smooth with yearly maintenance.",
      icon: <FaCalendarCheck className="text-3xl text-orange-500 mb-3" />,
    },
  ];

  useGSAP(() => {
    gsap.from(".homebanner", {
      y: 250,
      duration: 1,
      ease: "power1.in",
    });
  }, []);

  const [hoverIndex, setHoverIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    subject: "",
    projectDetail: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const validate = () => {
    const errors = {};
    const emailRegex = /^\S+@\S+\.\S+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!formData.name) errors.name = "Full name is required";
    if (!formData.email) errors.email = "Email is required";
    else if (!emailRegex.test(formData.email))
      errors.email = "Invalid email format";

    if (!formData.number) {
      errors.number = "Mobile number is required";
    } else if (formData.number.length !== 10) {
      errors.number = "Mobile number must be 10 digits";
    } else if (!phoneRegex.test(formData.number)) {
      errors.number = "Invalid mobile number format";
    }

    if (!formData.subject) errors.subject = "Subject is required";
    if (!formData.projectDetail)
      errors.projectDetail = "Project detail is required";

    return errors;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value?.toString(),
    }));
    setFormErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      const res = await Network("POST", "contact/submit", formData);

      if (res?.status) {
        setMessage(res.message);
        setFormData({
          name: "",
          email: "",
          number: "",
          subject: "",
          projectDetail: "",
        });
        setTimeout(() => {
          setMessage("");
        }, 5000);
      } else {
        setIsError(true);
        setMessage(res.message || "Something went wrong!");
        setTimeout(() => {
          setMessage("");
          setIsError(false);
        }, 5000);
      }
    } catch (error) {
      setMessage("Server Error. Please try again later.");
      console.error(error);
      setTimeout(() => {
        setMessage("");
      }, 1000);
    }
  };

  return (
    <div className="w-full overflow-x-hidden">
      <section
        id="hero"
        className="relative min-h-screen w-full flex items-center justify-center text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/home/background.jpg')] bg-cover bg-center z-0" />

        <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 md:px-8 lg:px-16 pt-24 pb-0 gap-10 text-center">
          <div className="w-full max-w-7xl space-y-6 pt-20">
            <div className="">
              <BlurText
                text="Manage sales with our advanced customizable POS software solutions"
                delay={90}
                animateBy="words"
                direction="top"
                // onAnimationComplete={handleAnimationComplete}
                className="text-5xl md:text-6xl font-bold leading-tight px-4 md:px-8 flex justify-center"
              />
            </div>
            <p
              className="text-base md:text-xl text-white/90 px-4 md:px-8 py-4"
              data-aos="fade-up"
              data-aos-duration="600"
            >
              Manage billing, inventory, staff, and customers all in one place.
              Seamless experience for both online and in-store operations.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-10 pt-4 justify-center"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <div>
                <h2 className="text-6xl font-bold">2x</h2>
                <p className="text-xl py-4">Faster checkout process</p>
              </div>
              <div>
                <h2 className="text-6xl font-bold">99%</h2>
                <p className="text-xl py-4">System uptime & reliability</p>
              </div>
            </div>

            <div
              className="flex justify-center"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              <a href="#contact">
                <button
                  className={cn(
                    "bg-indigo-100  text-black font-bold uppercase px-6 py-3 rounded-md",
                    "hover:bg-indigo-300 transition-all duration-200 ease-in cursor-pointer"
                  )}
                >
                  Get in Touch with Us!
                </button>
              </a>
            </div>
          </div>

          <div className="w-full flex justify-center -mb-12">
            <img
              src="/home/banner.png"
              alt="Analytics dashboard"
              className="w-full max-w-7xl homebanner"
            />
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-20 px-4 md:px-10">
        <div className="bg-white pt-10 px-4 md:px-10">
          <h4
            className="text-blue-600 font-semibold text-xl mb-2 text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Grow Your Business With Our POS
          </h4>
          <SplitText
            text="Delightfully simple and deceptively our point of sell system"
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-16 leading-14 flex justify-center w-full"
            delay={100}
            tag="h2"
            duration={0.8}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-50px"
            textAlign="center"
            // onLetterAnimationComplete={handleAnimationComplete}
          />

          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* {feature2.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-shadow duration-300 border border-transparent hover:border-green-500 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 200}
                data-aos-duration="1000"
              >
                <img
                  src={item.icon}
                  alt="icon"
                  className="h-10 mb-4 text-orange-500"
                />
                <h3 className="text-lg font-bold text-gray-800 mb-2 text-left">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-md text-left">{item.desc}</p>
              </div>
            ))} */}

            {feature2.map((item, index) => (
              <SpotlightCard
                key={index}
                className="custom-spotlight-card bg-white border-gray-200!"
                spotlightColor="rgba(186, 215, 242, 0.6)"
              >
                <img
                  src={item.icon}
                  alt="icon"
                  className="h-10 mb-4 text-orange-500"
                />
                <h3 className="text-lg font-bold text-gray-800 mb-2 text-left">
                  {item.title}
                </h3>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" data-aos="fade-up">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
            <div
              className="flex justify-center"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              <img
                src="/section1/01.png"
                alt="Feature"
                className="max-w-full"
              />
            </div>

            <div>
              <div className="mb-10">
                <SplitText
                  text="Software Key Features"
                  className="text-blue-600 font-semibold mb-2"
                  delay={50}
                  tag="p"
                  duration={0.8}
                  ease="power3.out"
                  splitType="words"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="100px"
                  textAlign="left"
                  // onLetterAnimationComplete={handleAnimationComplete}
                />

                <SplitText
                  text="Powerful features with incredible design"
                  className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight"
                  delay={50}
                  tag="h2"
                  duration={0.8}
                  ease="power3.out"
                  splitType="words"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="100px"
                  textAlign="left"
                  // onLetterAnimationComplete={handleAnimationComplete}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                  <div key={index} className="space-y-2">
                    <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full">
                      <img
                        src={feature.icon}
                        alt={feature.title}
                        className="w-6 h-6 object-contain"
                      />
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white" data-aos="fade-up">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center xl:flex-row-reverse">
            <div data-aos="fade-up-right" data-aos-duration="1500">
              <div className="mb-10">
                <p className="text-blue-600 font-semibold mb-2">
                  Who Can Use Our smart POS
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                  Our software capable for wide range of business and industries
                </h2>
              </div>
              <div className="h-4 lg:h-6"></div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-5">
                {businesses.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <img
                      src="icons/arrow.svg"
                      alt="Arrow Icon"
                      className="w-5 h-5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <h2 className="my-10">
                Everything you need to run your store smoothly our POS software
                is designed to streamline your operations, enhance customer
                experience, and drive growth with cutting-edge features.
              </h2>
            </div>

            <div
              className="flex justify-center"
              data-aos="fade-up-left"
              data-aos-duration="1500"
            >
              <img
                src="/section1/02.png"
                alt="Feature Illustration"
                className="max-w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4" data-aos="fade-up">
        <div
          className="bg-white py-10 px-6 pb-10 rounded-3xl shadow-2xl max-w-7xl mx-auto overflow-visible"
          data-aos="zoom-in"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10"
            data-aos="flip-up"
            data-aos-duration="2200"
          >
            Benefits of our <span className="text-orange-500">Smart POS</span>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-2" />
          </h2>

          <div
            className="flex flex-col md:flex-row gap-12"
            data-aos="flip-right"
            data-aos-duration="2200"
          >
            <div className="w-full md:w-1/2 flex justify-center items-start">
              <img
                src="/section1/04.png"
                alt="POS Devices"
                className="w-full max-w-xl object-contain"
              />
            </div>

            <div
              className="w-full md:w-1/2"
              data-aos="flip-left"
              data-aos-duration="2200"
            >
              <ul className="space-y-6 text-blue-700 text-lg font-medium relative">
                {benefits.map((item, index) => (
                  <li
                    key={index}
                    className="group cursor-pointer relative"
                    onMouseEnter={() => setHoverIndex(index)}
                    onMouseLeave={() => setHoverIndex(null)}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-8 h-8 flex items-center justify-center font-bold rounded-full shrink-0 transition-all duration-300 ${
                          hoverIndex === index
                            ? "bg-orange-500 text-white"
                            : "bg-blue-500 text-white"
                        }`}
                      >
                        {index + 1}
                      </div>

                      <span
                        className={`transition duration-300 ${
                          hoverIndex === index
                            ? "text-orange-600 font-semibold"
                            : ""
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ml-12 mt-2 ${
                        hoverIndex === index
                          ? "max-h-96 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="bg-white border border-orange-200 shadow-md text-gray-700 p-3 rounded-lg text-sm leading-relaxed">
                        {item.description}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white-50 py-10 pt-24 px-4">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div
              className="w-full md:w-1/2 order-first md:order-2"
              data-aos="fade-left"
              data-aos-duration="2500"
            >
              <img
                className="w-full"
                src="/section2/img-09.jpg"
                alt="POS System Illustration"
              />
            </div>
            <div
              className="w-full md:w-1/2 order-last md:order-1"
              data-aos="fade-right"
              data-aos-duration="2500"
            >
              <div className="text-blue-600 font-semibold uppercase mb-4">
                Why Choose Our POS
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 md:text-left">
                Your business, your rules – our POS makes it work
              </h2>
              <p className="py-5 text-gray-600">
                Designed for both retail and wholesale operations, our POS
                system helps streamline processes, deliver faster service, and
                provide full visibility across your sales and customer data.
                It’s the all-in-one tool you need to run smarter, sell quicker,
                and scale confidently.
              </p>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Empower your business with a smarter, stronger POS system
              </h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 text-lg mt-3">
                <li>
                  <strong>Fast Checkout & Transactions –</strong> Speed up the
                  entire billing process for smoother customer experiences.
                </li>
                <li>
                  <strong>Detailed Order & Sales Reports –</strong> Track every
                  order from purchase to delivery, and access complete sales
                  history.
                </li>
                <li>
                  <strong>Customer Cards & History –</strong> View complete
                  customer profiles, including preferences and purchase history.
                </li>
                <li>
                  <strong>Smart Discounts by Type –</strong> Apply dynamic
                  discounts based on customer group or product category with
                  ease.
                </li>
                <li>
                  <strong>Customizable POS Solutions –</strong> Need something
                  unique? We tailor our POS system to your specific business
                  requirements.
                </li>
              </ul>
            </div>
          </div>
          <div className=" md:px-6 mt-12">
            <p className="text-gray-700 text-lg md:text-md">
              Our POS platform goes beyond traditional sales tools. It's a
              complete business command center — designed to grow with you.
              Whether you require custom workflows, advanced reporting, or
              specialized pricing logic, our team can adapt the POS system to
              fit your exact needs, ensuring it aligns perfectly with how you do
              business.
            </p>
          </div>
        </div>
      </section>

      <section id="hardware&service" className="py-10 pt-16 bg-white">
        <div data-aos="zoom-in-up" data-aos-duration="1500">
          <div className="text-center mb-12 mt-10">
            <p className="text-blue-500 font-semibold">
              POS Hardware Components & Services
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 px-4">
              Empowering your business with reliable
              <br />
              hardware and seamless service.
            </h2>
          </div>
        </div>

        <div>
          <div
            className="space-y-16 max-w-6xl mx-auto px-4"
            data-aos="zoom-in-up"
            data-aos-duration="2700"
          >
            {hardwareItems.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center ${
                  item.align === "right" ? "md:flex-row-reverse" : ""
                }`}
                data-aos="zoom-in-up"
                data-aos-duration="1000"
                data-aos-delay={index * 200}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full md:w-[400px] h-60 object-cover rounded-xl shadow-md"
                />
                <div
                  className={`bg-white rounded-lg shadow-lg p-6 max-w-md mt-6 md:mt-0 ${
                    item.align === "right" ? "md:mr-[-40px]" : "md:ml-[-40px]"
                  }`}
                >
                  <h3 className="text-blue-700 font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-16 max-w-6xl mx-auto px-4"
            data-aos="zoom-in-up"
            data-aos-duration="2700"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
              Services we provide with POS
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={cn(
                    "bg-white hover:border-gray-200 rounded-lg p-6 text-center border-1 border-transparent ",
                    "transition-all duration-300 ease-in hover:shadow-md cursor-pointer"
                  )}
                  data-aos-delay={index * 200}
                >
                  <div className="text-orange-500 text-4xl mb-4">
                    {service.icon}
                  </div>
                  <h4 className="text-blue-500 font-semibold mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-20 px-6 bg-gray-50 text-center"
        data-aos="fade-up"
        data-aos-duration="2000"
      >
        <h2
          className="text-3xl md:text-4xl font-bold mb-14 text-gray-800"
          data-aos="fade-up"
          data-aos-duration="2000"
        >
          Billing & Payments simplified
        </h2>

        <div className="hidden md:grid max-w-7xl mx-auto grid-cols-1 md:grid-cols-3 gap-10">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="relative text-left"
              data-aos="fade-up"
              data-aos-duration="2000"
            >
              <div className="relative rounded-2xl shadow-lg overflow-hidden h-120">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-transparent" />
                <div className="relative z-10 p-6 flex flex-col justify-start h-full">
                  <h3
                    className="text-white font-bold text-xl mb-2"
                    data-aos="fade-up"
                    data-aos-duration="2000"
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-white text-sm"
                    data-aos="fade-up"
                    data-aos-duration="2000"
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
              <div className="absolute left-1/2 -bottom-20 transform -translate-x-1/2 z-20 flex flex-col items-center">
                <div className="w-40 h-40 bg-orange-50 rounded-full blur-md absolute -z-10"></div>
                <img
                  src={item.overlayImage}
                  alt="overlay"
                  className="w-50 h-50 object-contain drop-shadow-xl"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="md:hidden px-2">
          <Swiper
            pagination={{ clickable: true }}
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
          >
            {items.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div
                  className="relative text-left mb-20"
                  data-aos="fade-up"
                  data-aos-duration="2000"
                >
                  <div className="relative rounded-2xl shadow-lg overflow-hidden h-120">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-transparent" />
                    <div className="relative z-10 p-6 flex flex-col justify-start h-full">
                      <h3
                        className="text-white font-bold text-xl mb-2"
                        data-aos="fade-up"
                        data-aos-duration="2000"
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-white text-sm"
                        data-aos="fade-up"
                        data-aos-duration="2000"
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -bottom-10 transform -translate-x-1/2 z-20 flex flex-col items-center">
                    <div className="w-40 h-40 bg-orange-50 rounded-full blur-md absolute -z-10"></div>
                    <img
                      src={item.overlayImage}
                      alt="overlay"
                      className="w-40 h-40 object-contain drop-shadow-xl"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div
          className="mt-15 px-3 md:px-0 max-w-4xl mx-auto text-center text-gray-700"
          data-aos="fade-up"
          data-aos-duration="2000"
        >
          <p className="text-base md:text-lg">
            Smart POS systems simplify billing and payments by enabling fast,
            accurate checkouts with real-time invoice generation. They support
            multiple payment methods like UPI, cards, wallets, and cash,
            ensuring convenience for every customer. With features like bill
            splitting, automated tax handling, and instant syncing with
            inventory, Smart POS makes every transaction smooth and efficient.
            It streamlines operations while enhancing the customer experience at
            the counter.
          </p>
        </div>
      </section>

      <Plans />

      <section
        id="contact"
        className="bg-[url('/section3/contact_bg.jpg')] bg-cover bg-center bg-no-repeat py-16 px-4 md:px-16"
        data-aos="fade-up"
      >
        <div className="pt-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div
              className="relative w-full flex justify-center"
              data-aos="fade-left"
              data-aos-duration="3700"
            >
              <img
                src="/section3/call_now.png"
                alt="Contact"
                className="w-full max-w-[600px]"
              />
            </div>

            <div
              className="w-full flex flex-col items-center md:items-start text-center md:text-left"
              data-aos="fade-right"
              data-aos-duration="3700"
            >
              <p className="text-blue-600 font-semibold mb-2">Contact Us</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Get in Touch! Reach
                <br />
                out to us Today
              </h2>

              <form
                className="w-full max-w-xl space-y-4"
                onSubmit={handleSubmit}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name*"
                      className="border border-gray-700 rounded-md px-4 py-3 w-full"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    {formErrors.name && (
                      <span className="text-red-500 text-sm mt-1 block">
                        {formErrors.name}
                      </span>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email*"
                      className="border border-gray-700 rounded-md px-4 py-3 w-full"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    {formErrors.email && (
                      <span className="text-red-500 text-sm mt-1 block">
                        {formErrors.email}
                      </span>
                    )}
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="number"
                      placeholder="Mobile*"
                      className="border border-gray-700 rounded-md px-4 py-3 w-full"
                      value={formData.number}
                      onChange={handleChange}
                      required
                    />
                    {formErrors.number && (
                      <span className="text-red-500 text-sm mt-1 block">
                        {formErrors.number}
                      </span>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject*"
                      className="border border-gray-700 rounded-md px-4 py-3 w-full"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                    {formErrors.subject && (
                      <span className="text-red-500 text-sm mt-1 block">
                        {formErrors.subject}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <textarea
                    name="projectDetail"
                    placeholder="Write Project Details*"
                    rows="5"
                    className="border border-gray-700 rounded-md px-4 py-3 w-full"
                    value={formData.projectDetail}
                    onChange={handleChange}
                  />
                  {formErrors.projectDetail && (
                    <span className="text-red-500 text-sm mt-1 block">
                      {formErrors.projectDetail}
                    </span>
                  )}
                </div>
                <div className="flex justify-center md:justify-start">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-green-600 transition-all"
                  >
                    Send Message
                  </button>
                </div>
                {message && (
                  <p
                    className={`text-sm mt-2 font-medium ${
                      isError ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-10 px-4 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-14 w-auto cursor-pointer"
                onClick={() => (window.location.href = "/")}
              />
            </div>
            <p className="text-gray-400">
              Our POS software simplifies business operations with smart
              features, modern technology, and flexible tools to boost
              efficiency and productivity effortlessly. Simplify your operations
              with us.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#hardware&service" className="hover:text-white">
                  Hardwares & Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  Pricing
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Contact</h3>
            <p className="text-gray-400">Email: info@cmeinfotech.com</p>
            <p className="text-gray-400">Phone: +1 234 567 8901</p>
            <p className="text-gray-400">
              Location: CMEinfotech, Shreeji Pride, Second Floor, Opp. Euphoria
              Fitness Club, Manohar Nagar, Govind Nagar, Nashik-422001.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/cme.infotech.1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:opacity-80 transition"
                style={{ color: "#3b5998" }}
              >
                <FaFacebookF size={20} />
              </a>
              <a
                href="https://x.com/Cmeinfotech1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="hover:opacity-80 transition"
                style={{ color: "#1DA1F2" }}
              >
                <FaTwitter size={20} />
              </a>
              <a
                href="https://www.instagram.com/cmeinfotech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:opacity-80 transition"
                style={{ color: "#E1306C" }}
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/cme-infotech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:opacity-80 transition"
                style={{ color: "#0077B5" }}
              >
                <FaLinkedinIn size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} CME Infotech. All rights reserved.
        </div>
      </footer>

      <ScrollToTopButton />
      <WhatsAppButton />
    </div>
  );
};

export default Home;
