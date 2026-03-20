import { getLocalStorageSafe, setLocalStorage } from "../../store/AuthStore";
import WhatsAppButton from "../../components/whatapp_icon";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";
import { CheckCircle2 } from "lucide-react";
import { Network } from "../../api/Network";
import { initializeRazorpayPayment } from "../../utils/razorpay";
import { Spinner } from "../../../components/ui/spinner";
import { toast } from "sonner";
import { BorderBeam } from "../../../components/ui/border-beam";

const Plans = () => {
  const navigate = useNavigate();
  const userInfo = getLocalStorageSafe("userData");

  const [data, setData] = useState([]);
  const [processingPlanId, setProcessingPlanId] = useState(null);

  useEffect(() => {
    getPlans();
  }, []);

  const getPlans = useCallback(async () => {
    try {
      const res = await Network("GET", "subscription/list-plans");
      if (res?.status) {
        setData(res.data);
      }
    } catch (error) {}
  }, []);

  const handlePurchasePlan = useCallback(
    async (plan) => {
      if (!userInfo?.id || !userInfo.email) {
        toast.error("Please login to purchase a plan");
        navigate("/register");
        return;
      }

      setProcessingPlanId(plan.id);
      try {
        // Use initial vs upgrade flow based on user status
        const isFirstTime =
          !userInfo.paymentVerified ||
          userInfo.status === "PENDING_VERIFICATION" ||
          userInfo.status === "PAYMENT_REQUIRED";

        const setupEndpoint = isFirstTime
          ? "trial-payment/setup"
          : "subscription/upgrade-plan";
        const verifyEndpoint = isFirstTime
          ? "trial-payment/verification"
          : "subscription/verify-upgrade";

        const purchaseRes = await Network("POST", setupEndpoint, {
          planId: plan.id,
          adminId: userInfo.id,
        });

        // Handle both successful response structures
        const responseData = purchaseRes?.status
          ? purchaseRes
          : purchaseRes?.data;

        if (!responseData || !responseData.status) {
          const errorMessage =
            responseData?.message ||
            purchaseRes?.message ||
            "Failed to initiate subscription";
          toast.error(errorMessage);
          setProcessingPlanId(null);
          return;
        }

        const { subscriptionId, orderId, razorpayKey } = responseData;

        if (!subscriptionId && !orderId) {
          toast.error("Failed to initialize payment. Please try again.");
          setProcessingPlanId(null);
          return;
        }

        await initializeRazorpayPayment({
          key: razorpayKey,
          subscription_id: subscriptionId,
          orderId: orderId, // Some flows might use order_id
          name: "POS System",
          description: isFirstTime
            ? `Trial Subscription - ${plan.title}`
            : `Upgrade to ${plan.title}`,
          prefill: {
            email: userInfo.email || "",
            name: userInfo.name || "",
            contact: userInfo.contact || "",
          },
          handler: async (response) => {
            try {
              const verifyRes = await Network("POST", verifyEndpoint, {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_subscription_id:
                  response.razorpay_subscription_id || subscriptionId,
                razorpay_order_id: response.razorpay_order_id || orderId,
                razorpay_signature: response.razorpay_signature,
                planId: plan.id,
                adminId: userInfo.id,
              });

              const verifyData = verifyRes?.status
                ? verifyRes
                : verifyRes?.data;

              if (!verifyData?.status) {
                toast.error(
                  verifyData?.message || "Payment verification failed",
                );
                setProcessingPlanId(null);
                return;
              }

              toast.success(
                verifyData.message || "Plan activated successfully!",
              );

              // Update local storage with new status
              const updatedUserInfo = {
                ...userInfo,
                currentPlanId: plan.id,
                status:
                  verifyData.newStatus ||
                  (verifyData.subscriptionStatus === "active"
                    ? "ACTIVE_PAID"
                    : "TRIAL_ACTIVE"),
                subscriptionId: subscriptionId || verifyData.subscriptionId,
                paymentVerified: true,
              };

              setLocalStorage("userData", JSON.stringify(updatedUserInfo));

              // Refresh page after success
              setTimeout(() => {
                window.location.reload();
              }, 2000);
            } catch (err) {
              console.error("Verification error:", err);
              toast.error(
                "Payment verification failed. Please contact support.",
              );
              setProcessingPlanId(null);
            }
          },
          modal: {
            onDismiss: () => {
              setProcessingPlanId(null);
              toast.info("Payment cancelled");
            },
          },
        });
      } catch (error) {
        console.error("Purchase error:", error);
        toast.error(
          error?.message || "An error occurred while processing payment",
        );
        setProcessingPlanId(null);
      }
    },
    [userInfo, navigate],
  );

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50" />

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-100 to-purple-200 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-gradient-to-br from-green-100 to-teal-200 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-gradient-to-br from-orange-100 to-pink-200 rounded-full blur-3xl opacity-60" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="z-10 absolute right-2 md:right-10 top-3 font-bold border rounded-2xl px-5 bg-white/40">
        Hello {userInfo?.name ?? "User"}
      </div>
      <div className="relative z-10 py-12 sm:py-16 lg:py-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4">
          <img
            src="https://image.dataspantechnologies.com/dataspan/footer-logo2.png"
            alt="dataspan technologies"
            width="150"
          />
          <div className="border px-3 py-[2px] rounded-md flex items-center gap-3 bg-white/40">
            <span className="bg-green-400 w-1 h-1 rounded-full animate-ping opacity-80 "></span>
            <p className="text-xs font-medium">Free 14 Days trial</p>
          </div>
          <div className="text-center px-4">
            <h1 className="text-4xl font-semibold">Pricing plans</h1>
            <p className="text-muted-foreground">
              Simple & transparent pricing for all business sizes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
            {data?.map((plan, idx) => (
              <div
                key={idx}
                className={cn(
                  "border rounded-2xl p-4 pt-5 flex flex-col justify-between transition-all duration-300 bg-white/80 hover:border-slate-300 group relative",
                )}
              >
                {plan.isPopular && <BorderBeam borderWidth={2} size={200} />}
                {plan.isPopular && (
                  <div className="absolute z-10 -top-2.5 right-3 text-xs bg-white group-hover:border-slate-300 px-2 py-px border rounded-2xl">
                    Most Popular
                  </div>
                )}

                <div className="px-2">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {plan.title}
                  </h3>
                  <p className="mt-1 text-gray-400 text-sm font-medium">
                    {plan.subTitle}
                  </p>
                </div>

                <div className="mt-12">
                  <div className="flex items-baseline gap-2 px-2">
                    <span className="text-3xl font-bold ">
                      ₹{Math.floor(plan.price)}
                    </span>
                    <span className="text-gray-500 text-sm font-medium">
                      for{" "}
                      <span className="font-bold">{plan.billingPeriod}</span>{" "}
                      month
                    </span>
                  </div>
                  {plan?.originalPrice && (
                    <div className="flex items-baseline gap-2 px-2">
                      <span className="text-gray-500 text-md font-semibold line-through">
                        ₹{Math.floor(plan?.originalPrice)}
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => handlePurchasePlan(plan)}
                    disabled={processingPlanId === plan.id}
                    className={cn(
                      "mt-4 w-full py-3 px-6 rounded-xl font-semibold text-md transition-all duration-200",
                      "bg-[#f3f3f3] text-black hover:bg-[#ebeaea] active:scale-[0.98]",
                      processingPlanId === plan.id
                        ? "cursor-not-allowed opacity-60"
                        : "cursor-pointer",
                      userInfo?.currentPlanId === plan.id &&
                        "disabled cursor-not-allowed bg-sky-100 hover:bg-sky-100",
                    )}
                  >
                    {processingPlanId === plan.id ? (
                      <span className="flex items-center justify-center gap-2">
                        <Spinner className="w-4 h-4" />
                        Processing...
                      </span>
                    ) : userInfo?.currentPlanId === plan.id ? (
                      "Active Plan"
                    ) : (
                      "Buy now"
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-6xl w-full px-5 my-10">
            <div className="grid grid-cols-4 pb-6 border-b border-white/10 text-sm font-semibold text-gray-400">
              <div className="col-span-1 text-black text-base">Features</div>
              {data.map((item, idx) => (
                <div key={idx} className="text-center text-black/70">
                  {item.title}
                </div>
              ))}
            </div>

            <div className="divide-y divide-white/5">
              {data[0]?.features.map((feature, index) => (
                <div key={index} className="grid grid-cols-4 py-5 items-center">
                  <div className="col-span-1 flex items-center gap-2 text-gray-600 font-medium">
                    {feature}
                    {/* <HelpCircle className="w-3.5 h-3.5 text-gray-400 cursor-pointer hover:text-gray-400 transition-colors" /> */}
                  </div>

                  {Array.from({ length: data?.length }).map((_, idx) => (
                    <div
                      key={idx}
                      className="text-center flex justify-center text-gray-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="w-full max-w-6xl">
            <div className="border rounded-2xl p-5 flex flex-col gap-8 md:flex-row items-center justify-between transition-all duration-300 bg-white/80">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  Looking for a tailored solution?
                </h3>
                <p className="mt-1 text-gray-400 text-sm font-medium">
                  Our team can help you design a plan with the specific features
                  and scale your business requirdes.
                </p>
              </div>
              <button
                onClick={() => navigate("/#contact")}
                className={cn(
                  "py-3 w-full md:w-1/5 rounded-xl font-semibold text-md transition-all duration-200",
                  "bg-[#f3f3f3] text-black hover:bg-[#ebeaea] active:scale-[0.98] cursor-pointer",
                )}
              >
                Contact us
              </button>
            </div>
          </div>
        </div>
      </div>
      <WhatsAppButton />
      {/* <footer className="mt-12 w-full border-t space-y-1 py-4 text-center text-sm flex flex-col items-center text-gray-600">
        <p className="text-center font-bold">Contact us</p>
        <div className="w-lg space-y-2">
          <p>example@email.com</p>
          <p>+91 9272169112</p>
        </div>
      </footer> */}
    </div>
  );
};

export default Plans;
