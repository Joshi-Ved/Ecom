async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload;
}

function setStatus(message, ok = true) {
  const status = document.getElementById("paymentStatus");
  if (!status) return;
  status.textContent = message;
  status.className = `text-sm ${ok ? "text-emerald-700" : "text-red-700"}`;
}

function getSessionEmailFallback() {
  try {
    const session = JSON.parse(localStorage.getItem("finbridgeAuthSession") || "null");
    return session?.email || "";
  } catch {
    return "";
  }
}

function storeLastPayment(data) {
  localStorage.setItem("finbridgeLastPayment", JSON.stringify(data));
}

function getLastPayment() {
  try {
    return JSON.parse(localStorage.getItem("finbridgeLastPayment") || "null");
  } catch {
    return null;
  }
}

async function createOrder(amountInr, payerName, payerEmail) {
  return fetchJson("/api/payments/create-order", {
    method: "POST",
    body: JSON.stringify({
      amountInr,
      payerName,
      payerEmail,
      currency: "INR",
    }),
  });
}

async function verifyPayment(result) {
  return fetchJson("/api/payments/verify", {
    method: "POST",
    body: JSON.stringify(result),
  });
}

function openRazorpayCheckout(orderPayload, payerName, payerEmail) {
  const options = {
    key: orderPayload.keyId,
    amount: orderPayload.order.amount,
    currency: orderPayload.order.currency,
    name: "FinBridge",
    description: "Test Mode Payment",
    order_id: orderPayload.order.id,
    prefill: {
      name: payerName,
      email: payerEmail,
    },
    theme: {
      color: "#111827",
    },
    handler: async function handler(response) {
      try {
        const verified = await verifyPayment({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        storeLastPayment({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        setStatus(`Payment verified: ${verified.paymentId}`, true);
      } catch (error) {
        setStatus(error.message || "Verification failed", false);
      }
    },
    modal: {
      ondismiss: function onDismiss() {
        setStatus("Payment popup closed.", false);
      },
    },
  };

  const razorpay = new window.Razorpay(options);
  razorpay.open();
}

function bindPayNow() {
  const payButton = document.getElementById("payNowBtn");
  if (!payButton) return;

  payButton.addEventListener("click", async () => {
    const payerName = (document.getElementById("payerName")?.value || "").trim() || "FinBridge User";
    const payerEmailInput = (document.getElementById("payerEmail")?.value || "").trim();
    const payerEmail = payerEmailInput || getSessionEmailFallback() || "client@finbridge.com";
    const amountInr = Number(document.getElementById("amountInr")?.value || 0);

    if (!Number.isFinite(amountInr) || amountInr <= 0) {
      setStatus("Enter a valid amount greater than 0.", false);
      return;
    }

    try {
      setStatus("Creating Razorpay order...", true);
      const orderPayload = await createOrder(amountInr, payerName, payerEmail);
      openRazorpayCheckout(orderPayload, payerName, payerEmail);
    } catch (error) {
      setStatus(error.message || "Unable to create order.", false);
    }
  });
}

function bindVerifyLast() {
  const verifyButton = document.getElementById("verifyLastBtn");
  if (!verifyButton) return;

  verifyButton.addEventListener("click", async () => {
    const lastPayment = getLastPayment();
    if (!lastPayment) {
      setStatus("No payment details found in this browser session.", false);
      return;
    }

    try {
      const verified = await verifyPayment(lastPayment);
      setStatus(`Last payment verified again: ${verified.paymentId}`, true);
    } catch (error) {
      setStatus(error.message || "Verification failed.", false);
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("payerEmail");
  if (emailInput && !emailInput.value) {
    emailInput.value = getSessionEmailFallback();
  }

  bindPayNow();
  bindVerifyLast();
});
