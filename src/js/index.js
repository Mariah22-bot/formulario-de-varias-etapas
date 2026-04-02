document.addEventListener("DOMContentLoaded", () => {
  // =========================
  // STATE
  // =========================
  const state = {
    currentStep: 1,
    data: {
      name: "",
      email: "",
      phone: "",
      plan: "",
      billing: "monthly",
      addons: []
    }
  };

  const PLAN_PRICES = {
    monthly: {
      arcade: "$9/mo",
      advanced: "$12/mo",
      pro: "$15/mo"
    },
    yearly: {
      arcade: "$90/yr",
      advanced: "$120/yr",
      pro: "$150/yr"
    }
  };

  const ADDON_PRICES = {
    monthly: {
      "online-service": "+$1/mo",
      "larger-storage": "+$2/mo",
      "customizable-profile": "+$2/mo"
    },
    yearly: {
      "online-service": "+$10/yr",
      "larger-storage": "+$20/yr",
      "customizable-profile": "+$20/yr"
    }
  };

  const PLAN_NAMES = {
    arcade: "Arcade",
    advanced: "Advanced",
    pro: "Pro"
  };

  const ADDON_DETAILS = {
    "online-service": {
      label: "Online service",
      amount: { monthly: 1, yearly: 10 }
    },
    "larger-storage": {
      label: "Larger storage",
      amount: { monthly: 2, yearly: 20 }
    },
    "customizable-profile": {
      label: "Customizable profile",
      amount: { monthly: 2, yearly: 20 }
    }
  };

  // =========================
  // SELECTORS
  // =========================
  const steps = document.querySelectorAll("section[data-step]");
  const nextButtons = document.querySelectorAll("[data-next]");
  const prevButtons = document.querySelectorAll("[data-prev]");
  const appContainer = document.querySelector(".app__container");
  const inputs = document.querySelectorAll("[data-field]");
  const planInputs = document.querySelectorAll("input[name='plan']");
  const addonInputs = document.querySelectorAll("input[name='addons']");
  const billingToggle = document.querySelector(".billing-toggle__switch");
  const billingLabels = document.querySelectorAll(".billing-toggle__label");
  const changeButtons = document.querySelectorAll("[data-change-step]");
  const confirmButton = document.querySelector("[data-confirm]");

  // =========================
  // INIT
  // =========================
  function init() {
    showStep(state.currentStep);
    attachEvents();
  }

  // =========================
  // STEP CONTROL
  // =========================
  function showStep(step) {
    steps.forEach(el => {
      const isCurrent = Number(el.dataset.step) === step;

      el.classList.toggle("is-active", isCurrent);
      el.classList.toggle("is-hidden", !isCurrent);
    });

    updateSidebar(step);

    if (step === 2) {
      renderStep2();
    }

    if (step === 3) {
      renderStep3();
    }

    if (step === 4) {
      renderStep4();
    }

    if (appContainer) {
      appContainer.classList.toggle("is-thank-you", step === 5);
    }
  }

  function updateSidebar(step) {
    const items = document.querySelectorAll(".sidebar__item");

    items.forEach(item => {
      const itemStep = Number(item.dataset.step);
      item.classList.toggle("is-active", itemStep === step);
    });
  }

  function nextStep() {
    if (!validateStep(state.currentStep)) return;

    state.currentStep++;
    showStep(state.currentStep);
  }

  function prevStep() {
    state.currentStep--;
    showStep(state.currentStep);
  }

  // =========================
  // VALIDATION
  // =========================
  function validateStep(step) {
    let isValid = true;

    if (step === 1) {
      const name = getInput("name");
      const email = getInput("email");
      const phone = getInput("phone");

      if (!validateName(name)) isValid = false;
      if (!validateEmail(email)) isValid = false;
      if (!validatePhone(phone)) isValid = false;
    }

    if (step === 2) {
      const selectedPlan = document.querySelector("input[name='plan']:checked");

      if (!selectedPlan) {
        isValid = false;
      } else {
        state.data.plan = selectedPlan.value;
      }
    }

    return isValid;
  }

  function validateName(input) {
    const value = input.value.trim();

    if (!value) {
      showError(input, "Name is required");
      return false;
    }

    clearError(input);
    state.data.name = value;
    return true;
  }

  function validateEmail(input) {
    const value = input.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value) {
      showError(input, "Email is required");
      return false;
    }

    if (!regex.test(value)) {
      showError(input, "Invalid email");
      return false;
    }

    clearError(input);
    state.data.email = value;
    return true;
  }

  function validatePhone(input) {
    const value = input.value.trim();
    const regex = /^[0-9+\s()-]{7,}$/;

    if (!value) {
      showError(input, "Phone is required");
      return false;
    }

    if (!regex.test(value)) {
      showError(input, "Invalid phone number");
      return false;
    }

    clearError(input);
    state.data.phone = value;
    return true;
  }

  // =========================
  // ERROR HANDLING
  // =========================
  function showError(input, message) {
    const group = input.closest(".form__group");
    const error = group.querySelector(".form__error");

    group.classList.add("has-error");
    error.textContent = message;

    input.setAttribute("aria-invalid", "true");
  }

  function clearError(input) {
    const group = input.closest(".form__group");
    const error = group.querySelector(".form__error");

    group.classList.remove("has-error");
    error.textContent = "";

    input.removeAttribute("aria-invalid");
  }

  // =========================
  // STEP 2 RENDERING
  // =========================
  function renderStep2() {
    if (state.data.plan) {
      const selected = document.querySelector(`input[name='plan'][value="${state.data.plan}"]`);
      if (selected) {
        selected.checked = true;
      }
    }

    updatePlanSelection();
    renderBillingToggle();
    updateBillingDetails();
  }

  function updatePlanSelection() {
    planInputs.forEach(input => {
      const card = input.closest(".plan-card");
      if (!card) return;
      card.classList.toggle("plan-card--active", input.checked);
    });
  }

  function renderBillingToggle() {
    const isYearly = state.data.billing === "yearly";
    billingToggle?.setAttribute("aria-pressed", String(isYearly));

    if (billingLabels.length === 2) {
      billingLabels[0].classList.toggle("billing-toggle__label--active", !isYearly);
      billingLabels[1].classList.toggle("billing-toggle__label--active", isYearly);
    }
  }

  function updateBillingDetails() {
    const isYearly = state.data.billing === "yearly";
    planInputs.forEach(input => {
      const card = input.closest(".plan-card");
      if (!card) return;

      const price = card.querySelector(".plan-card__price");
      const note = card.querySelector(".plan-card__note");
      const plan = input.value;

      if (price) {
        price.textContent = PLAN_PRICES[state.data.billing][plan];
      }

      if (note) {
        note.style.display = isYearly ? "" : "none";
      }
    });

    updateAddonPricing();
  }

  function updateAddonPricing() {
    const isYearly = state.data.billing === "yearly";
    addonInputs.forEach(input => {
      const card = input.closest(".addon-card");
      if (!card) return;

      const price = card.querySelector(".addon-card__price");
      if (price) {
        price.textContent = ADDON_PRICES[state.data.billing][input.value];
      }
    });
  }

  function renderStep3() {
    addonInputs.forEach(input => {
      const card = input.closest(".addon-card");
      if (!card) return;
      card.classList.toggle("addon-card--active", input.checked);
    });
    updateAddonPricing();
  }

  function renderStep4() {
    const plan = state.data.plan || "arcade";
    const billing = state.data.billing;
    const nameElement = document.querySelector(".summary-card__plan-name");
    const priceElement = document.querySelector(".summary-card__plan-price");
    const addonsContainer = document.querySelector(".summary-addons");
    const totalLabel = document.querySelector(".summary-total__label");
    const totalPrice = document.querySelector(".summary-total__price");

    if (!nameElement || !priceElement || !addonsContainer || !totalLabel || !totalPrice) return;

    const periodLabel = billing === "yearly" ? "Yearly" : "Monthly";
    const periodShort = billing === "yearly" ? "yr" : "mo";

    nameElement.textContent = `${PLAN_NAMES[plan]} (${periodLabel})`;
    priceElement.textContent = PLAN_PRICES[billing][plan];

    addonsContainer.innerHTML = "";
    let totalAmount = Number(PLAN_PRICES[billing][plan].replace(/[^0-9]/g, ""));

    if (state.data.addons.length > 0) {
      state.data.addons.forEach(addon => {
        const detail = ADDON_DETAILS[addon];
        if (!detail) return;

        const amount = detail.amount[billing];
        totalAmount += amount;

        const addonItem = document.createElement("div");
        addonItem.className = "summary-addon";
        addonItem.innerHTML = `
          <span class="summary-addon__label">${detail.label}</span>
          <span class="summary-addon__price">+$${amount}/${periodShort}</span>
        `;
        addonsContainer.appendChild(addonItem);
      });
    } else {
      addonsContainer.innerHTML = `<p class="summary-addons__empty">No add-ons selected</p>`;
    }

    totalLabel.textContent = `Total (per ${billing === "yearly" ? "year" : "month"})`;
    totalPrice.textContent = `+$${totalAmount}/${periodShort}`;
  }

  function toggleBilling() {
    state.data.billing = state.data.billing === "monthly" ? "yearly" : "monthly";
    renderBillingToggle();
    updateBillingDetails();
  }

  // =========================
  // HELPERS
  // =========================
  function getInput(name) {
    return document.querySelector(`[data-field="${name}"]`);
  }

  // =========================
  // EVENTS
  // =========================
  function attachEvents() {
    // Next buttons
    nextButtons.forEach(btn => {
      btn.addEventListener("click", e => {
        e.preventDefault();
        nextStep();
      });
    });

    // Prev buttons
    prevButtons.forEach(btn => {
      btn.addEventListener("click", e => {
        e.preventDefault();
        prevStep();
      });
    });

    // Plan selection
    planInputs.forEach(input => {
      input.addEventListener("change", () => {
        state.data.plan = input.value;
        updatePlanSelection();
      });
    });

    // Add-on selection
    addonInputs.forEach(input => {
      input.addEventListener("change", () => {
        const addon = input.value;
        const index = state.data.addons.indexOf(addon);

        if (input.checked && index === -1) {
          state.data.addons.push(addon);
        }

        if (!input.checked && index !== -1) {
          state.data.addons.splice(index, 1);
        }

        const card = input.closest(".addon-card");
        if (card) {
          card.classList.toggle("addon-card--active", input.checked);
        }
      });
    });

    // Billing toggle
    if (billingToggle) {
      billingToggle.addEventListener("click", () => {
        toggleBilling();
      });
    }

    // Change link inside summary
    changeButtons.forEach(button => {
      button.addEventListener("click", event => {
        event.preventDefault();
        state.currentStep = Number(button.dataset.changeStep) || 2;
        showStep(state.currentStep);
      });
    });

    // Confirm button
    if (confirmButton) {
      confirmButton.addEventListener("click", () => {
        state.currentStep = 5;
        showStep(state.currentStep);
      });
    }

    // Real-time validation
    inputs.forEach(input => {
      input.addEventListener("input", () => {
        const field = input.dataset.field;

        if (field === "name") validateName(input);
        if (field === "email") validateEmail(input);
        if (field === "phone") validatePhone(input);
      });
    });
  }

  // =========================
  // START
  // =========================
  init();
});