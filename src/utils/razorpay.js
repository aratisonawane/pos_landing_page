export const loadRazorpayScript = () => {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(window.Razorpay);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    
    if (existingScript) {
      existingScript.onload = () => resolve(window.Razorpay);
      existingScript.onerror = () => reject(new Error("Failed to load Razorpay script"));
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => {
      if (window.Razorpay) {
        resolve(window.Razorpay);
      } else {
        reject(new Error("Razorpay object not found after script load"));
      }
    };

    script.onerror = () => {
      reject(new Error("Failed to load Razorpay payment gateway"));
    };

    document.body.appendChild(script);
  });
};

export const initializeRazorpayPayment = async (options) => {
  try {
    const Razorpay = await loadRazorpayScript();

    const razorpayOptions = {
      key: options.key,
      amount: options.amount,
      currency: options.currency || "INR",
      name: options.name || "POS System",
      description: options.description || "Subscription Plan Purchase",
      prefill: {
        email: options.prefill?.email || "",
        name: options.prefill?.name || "",
        contact: options.prefill?.contact || "",
      },
      theme: {
        color: "#10b981", 
      },
      handler: options.handler,
      modal: {
        ondismiss: options.modal?.onDismiss || (() => {}),
      },
    };

    if (options.orderId) {
      razorpayOptions.order_id = options.orderId;
    } else if (options.subscription_id) {
      razorpayOptions.subscription_id = options.subscription_id;
    }

    const razorpay = new Razorpay(razorpayOptions);
    razorpay.open();
    
    return razorpay;
  } catch (error) {
    console.error("Razorpay initialization error:", error);
    throw error;
  }
};

