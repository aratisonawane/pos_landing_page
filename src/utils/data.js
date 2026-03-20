import {
  FaTools,
  FaUserGraduate,
  FaFileInvoiceDollar,
  FaHeadset,
  FaCode,
  FaCalendarCheck,
} from "react-icons/fa";

const features = [
  {
    icon: "/icons/fast-checkout.png",
    title: "Quick Checkout",
    desc: "Speed up transactions with smart billing and intuitive workflows.",
  },
  {
    icon: "/icons/inventory.png",
    title: "Real-Time Inventory",
    desc: "Track inventory across all stores and get low-stock alerts.",
  },
  {
    icon: "/icons/analytics.png",
    title: "Sales and Payment Preocess",
    desc: "Get detailed sales reports and monitor performance in real-time.",
  },
  {
    icon: "/icons/security.png",
    title: "Secure Transactions",
    desc: "Ensure safe payments with encryption and fraud detection.",
  },
];
const items = [
  {
    title: "Mobile POS",
    desc: "With the Smart Merchant mobile app/POS, you can manage your business and transactions from anywhere.",
    image: "/section2/mobile-1.jpg",
    overlayImage: "section2/Pos-mobile.png",
  },
  {
    title: "Desktop POS",
    desc: "Use your personal or business computer to bill customers, even when offline.",
    image: "/section2/desktop-2.jpg",
    overlayImage: "section2/Pos-Desktop.png",
  },
  {
    title: "Inventory Management",
    desc: "Have more than one warehouse? With Smart Merchant you can easily manage your inventory at different locations.",
    image: "/section2/inventory-1.jpg",
    overlayImage: "section2/Pos-Storage.png",
  },
];
const businesses = [
  "Retail Stores",
  "Grocery Stores",
  "Restaurants and Cafes",
  "Convenience Stores",
  "eCommerce Businesses",
  "Hospitality and Hotels",
  "Salons and Spas",
  "And Many More..",
];
const benefits = [
  {
    title: "Easy Billing",
    description:
      "Generate hassle-free, GST-compliant invoices with our intuitive POS system. Our user-friendly interface ensures fast billing, reduces human error, and enhances customer checkout experiences.",
  },
  {
    title: "Multiple Payment Options",
    description:
      "Offer flexibility to your customers with support for cash, UPI, credit/debit cards, mobile wallets, and more—all seamlessly integrated into your billing system.",
  },
  {
    title: "Multi-store Management",
    description:
      "Easily monitor and control multiple store locations from a single dashboard. Get real-time visibility into sales, stock, and staff performance across all branches.",
  },
  {
    title: "Staff Management",
    description:
      "Efficiently manage your team with customizable roles and permissions, shift tracking, and activity logs. Improve accountability and streamline operations for every staff member.",
  },
  {
    title: "Catalog and Inventory Management",
    description:
      "Keep your product catalog organized and inventory up to date. Track stock levels, receive low-stock alerts, and manage product variants, all from one place.",
  },
  {
    title: "Reports",
    description:
      "Make smarter business decisions with in-depth reports on sales, inventory, staff productivity, and customer behavior. Get insights that help drive growth and profitability.",
  },
];
const feature2 = [
  {
    icon: "/icons/store.svg",
    title: "Suitable For All Types Businesses",
    desc: "Our POS supports all industries, scaling easily from small shops to large franchises and services.",
  },
  {
    icon: "/icons/money.svg",
    title: "Cost Effective With Affordable Price",
    desc: "Get top POS features, analytics, and support at unbeatable value with our affordable pricing model.",
  },
  {
    icon: "/icons/setup.svg",
    title: "Easy to Setup & No IT knowledge Need",
    desc: "Start in minutes with our easy setup—no tech skills needed, perfect for every business owner.",
  },
  {
    icon: "/icons/dashboard.svg",
    title: "Modern & Attractive User Dashboard",
    desc: "Track sales, inventory, staff, and reports easily with real-time insights from a sleek dashboard.",
  },
];
const plans = [
  {
    name: "Starter",
    subtitle: "Ideal for small businesses",
    price: "$24",
    features: [
      { name: "Only for one user", included: true },
      { name: "Inventory management", included: true },
      { name: "Sells report & analysis", included: true },
      { name: "Extreme functionality", included: false },
      { name: "Bar code scanning", included: false },
      { name: "Free 24/7 support", included: false },
    ],
    isPopular: false,
  },
  {
    name: "Standard",
    subtitle: "Most businesses choose this",
    price: "$50",
    features: [
      { name: "For multiple Users", included: true },
      { name: "Inventory management", included: true },
      { name: "Sells report & analysis", included: true },
      { name: "Extreme functionality", included: true },
      { name: "Bar code scanning", included: true },
      { name: "Free 24/7 support", included: true },
    ],
    isPopular: true,
  },
  {
    name: "Customised",
    subtitle: "Tailored to your business needs",
    price: "Custom Price",
    features: [
      { name: "Customized as per customer’s needs", included: true },
      { name: "For multiple Users", included: true },
      { name: "Sells report & analysis", included: true },
      { name: "Extreme functionality & security", included: true },
      { name: "Bar code scanning", included: true },
      { name: "Free 24/7 support", included: true },
    ],
    isPopular: false,
  },
];
const hardwareItems = [
  {
    title: "Screen (Touch Display)",
    description:
      "A modern POS screen acts as the central command hub for transactions. With an intuitive touch interface, it allows staff to process sales quickly and manage inventory with ease.",
    image: "/section1/pos-screen.jpg",
    align: "left",
  },
  {
    title: "Barcode Reader",
    description:
      "Speed up checkout and eliminate errors with a high-precision barcode scanner. It ensures accurate and real-time product identification.",
    image: "/section1/pos-scanner.jpg",
    align: "right",
  },
  {
    title: "Receipt Printer",
    description:
      "Print receipts, order tickets, or logs instantly. Our POS-compatible printers are fast, reliable, and ideal for smooth customer experience.",
    image: "/section1/pos-printer.jpg",
    align: "left",
  },
];

export {
  plans,
  items,
  feature2,
  features,
  benefits,
  businesses,
  hardwareItems,
};
