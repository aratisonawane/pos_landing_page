import { Network } from "../../api/Network";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { cn } from "../../lib/utils";

const Plans = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getPlans();
  }, []);

  const getPlans = useCallback(async () => {
    try {
      const res = await Network("GET", "subscription/list-plans");
      if (res?.status) {
        console.log(res.data);
        setData(res.data);
      }
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  }, [setData]);

  return (
    <section
      id="pricing"
      className="py-24 bg-slate-50 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-centermax-w-3xl mx-auto text-center mb-16"
          data-aos="fade-up"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-4 border border-indigo-100">
            Flexible Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Plans that scale with your business
          </h2>
          <p className="text-lg text-slate-600">
            Simple, transparent pricing. No hidden fees.
          </p>
        </div>

        {data.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.map((plan, index) => (
              <div
                key={index}
                className={cn(
                  "relative p-8 rounded-2xl transition-all duration-300 flex flex-col h-full grow",
                  plan.isPopular
                    ? "bg-white border-2 border-indigo-600 scale-105 z-10 m-2 md:m-0"
                    : "bg-white border border-slate-200 hover:border-indigo-300"
                )}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {plan.isPopular && (
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-md whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.title}</h3>
                  <p className="text-slate-500 text-sm h-10">{plan.subTitle}</p>
                </div>

                <div className="mb-4 flex items-baseline">
                  <span className="text-3xl font-extrabold text-slate-900">₹{plan.price}</span>
                  <span className="text-slate-500 ml-2 font-medium">for <span className="font-bold">{plan.billingPeriod}</span> month</span>
                </div>

                <ul className="space-y-3 mb-5 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to={"/authentication"} className="w-full">
                  <button
                    className={cn(
                      "w-full py-4 rounded-xl font-bold transition-all duration-200",
                      plan.isPopular
                        ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.02]"
                        : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-800"
                    )}
                  >
                    Get Started
                  </button>
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 border border-slate-200 bg-white rounded-2xl p-8 md:px-8 md:py-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-slate-900 mb-1">Need a custom enterprise solution?</h3>
            <p className="text-slate-600 max-w-xl text-sm">
              For large organizations requiring custom integrations, dedicated support, and SLA guarantees.
            </p>
          </div>
          <a href="#contact">
            <button className="px-18 py-3 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-800 font-bold rounded-xl transition-all hover:shadow">
              Contact Sales
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Plans;
