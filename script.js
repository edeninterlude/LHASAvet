// ========================================
// MENU
// ========================================

const overlay = document.querySelector('.menu-overlay');
const trigger = document.querySelector('.menu-trigger');
const close = document.querySelector('.menu-close');

if (trigger && overlay) {
    trigger.addEventListener('click', () => {
        overlay.classList.add('open');
    });
}

if (close && overlay) {
    close.addEventListener('click', () => {
        overlay.classList.remove('open');
    });
}


// ========================================
// GENERAL FORM NOTICES
// ========================================

const toast = document.querySelector('.toast');
let toastTimer;

function notice(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}


// ========================================
// SHOP FILTERS
// ========================================

document.querySelectorAll('.filters button').forEach(button => {
    button.addEventListener('click', () => {

        document.querySelectorAll('.filters button').forEach(item => {
            item.classList.remove('active');
        });

        button.classList.add('active');

        const filter = button.dataset.filter;

        document.querySelectorAll('.product-card').forEach(product => {
            product.hidden =
                filter !== 'all' &&
                product.dataset.category !== filter;
        });
    });
});


// ========================================
// SIZE SELECTION
// ========================================

document.querySelectorAll('.sizes button').forEach(button => {
    button.addEventListener('click', () => {

        document.querySelectorAll('.sizes button').forEach(size => {
            size.classList.remove('selected');
        });

        button.classList.add('selected');
    });
});


// ========================================
// COLOR SELECTION
// ========================================

document.querySelectorAll('.swatches .swatch').forEach(button => {
    button.addEventListener('click', () => {

        document.querySelectorAll('.swatches .swatch').forEach(swatch => {
            swatch.classList.remove('selected');
        });

        button.classList.add('selected');
    });
});


// ========================================
// NEWSLETTER & SUPPORT FORMS
// ========================================

document.querySelectorAll('.newsletter-form, .support-form').forEach(form => {
    form.addEventListener('submit', event => {
        event.preventDefault();

        if (form.classList.contains('support-form')) {
            notice('MESSAGE RECEIVED — THANK YOU');
        } else {
            notice('THANK YOU FOR SUBSCRIBING');
        }

        form.reset();
    });
});


// ========================================
// PAGE-SPECIFIC INTERACTIONS MOVED FROM HTML
// ========================================


// ===== Page-specific behavior: contact.html =====
const contactForm = document.getElementById("lhasaContactForm");
const contactSuccess = document.getElementById("contactSuccess");

if (contactForm && contactSuccess) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        contactSuccess.style.display = "block";
        contactSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}



 // ===== Page-specific behavior: membership.html =====
const billingToggle = document.querySelector(".billing-toggle");
const planCard = document.querySelector(".plan-card");

if (billingToggle && planCard) {
    const monthlyPrice = planCard.querySelector(".price-monthly");
    const yearlyPrice = planCard.querySelector(".price-yearly");
    const labels = billingToggle.querySelectorAll(".billing-label");

    function setBillingPeriod(yearly) {
        // Show the correct price
        if (monthlyPrice) {
            monthlyPrice.style.display = yearly ? "none" : "";
        }

        if (yearlyPrice) {
            yearlyPrice.style.display = yearly ? "" : "none";
        }

        // Update active billing styles
        billingToggle.classList.toggle("yearly-active", yearly);
        planCard.classList.toggle("show-yearly", yearly);

        if (labels.length >= 2) {
            labels[0].classList.toggle("billing-muted", yearly);
            labels[1].classList.toggle("billing-muted", !yearly);
        }
    }

    // Start with monthly pricing
    setBillingPeriod(false);

    billingToggle.addEventListener("click", () => {
        const isYearly = billingToggle.classList.contains("yearly-active");
        setBillingPeriod(!isYearly);
    });
}


// ===== Page-specific behavior: faq.html =====
const faqSearch = document.getElementById("faqSearch");
const faqCategories = document.querySelectorAll(".faq-category");
const faqGroups = document.querySelectorAll(".faq-group");
const noResults = document.getElementById("faqNoResults");

let activeCategory = "all";

function filterFAQs() {
    if (!faqSearch) return;

    const search = faqSearch.value.toLowerCase().trim();
    let visibleCount = 0;

    faqGroups.forEach(group => {
        const categoryMatch =
            activeCategory === "all" ||
            group.dataset.group === activeCategory;

        let groupHasResults = false;

        group.querySelectorAll(".faq-item").forEach(item => {
            const matchesSearch =
                item.textContent.toLowerCase().includes(search);

            const visible = categoryMatch && matchesSearch;

            item.style.display = visible ? "" : "none";

            if (visible) {
                groupHasResults = true;
                visibleCount++;
            }
        });

        group.style.display = groupHasResults ? "" : "none";
    });

    if (noResults) {
        noResults.style.display =
            visibleCount === 0 ? "block" : "none";
    }
}

if (faqSearch && faqCategories.length && faqGroups.length) {

    faqSearch.addEventListener("input", filterFAQs);

    faqCategories.forEach(button => {
        button.addEventListener("click", () => {

            faqCategories.forEach(category => {
                category.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.category;

            filterFAQs();
        });
    });

    filterFAQs();
}

        
// ========================================
// ACCOUNT PAGE TABS AND DEMO FORMS
// ========================================
const accountTabs = document.querySelectorAll("[data-account-tab]");
const signInForm = document.getElementById("signInForm");
const createAccountForm = document.getElementById("createAccountForm");

accountTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const creating = tab.dataset.accountTab === "create";
        accountTabs.forEach(item => item.classList.toggle("active", item === tab));
        if (signInForm) signInForm.hidden = creating;
        if (createAccountForm) createAccountForm.hidden = !creating;
    });
});

[signInForm, createAccountForm].forEach(form => {
    if (!form) return;
    form.addEventListener("submit", event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const feedback = form.querySelector(".account-feedback");
        if (feedback) feedback.textContent =
            "This account feature is a demo. Connect an account service to enable secure sign-in.";
    });
});

