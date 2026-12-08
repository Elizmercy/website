const BASE_PRICE = 7500; 

const SIZE_PRICES = {
    small: 0,
    large: 4500
};

const MILK_PRICES = {
    whole: 0,
    oat: 500,
    almond: 2000
};

const EXTRA_SHOT_PRICE = 450;

function calculateCoffeeTotal() {
    const sizeSelect = document.getElementById("size");
    const milkSelect = document.getElementById("milk");
    const shotsInput = document.getElementById("shots");
    const resultEl = document.getElementById("coffee-result");

    const selectedSize = sizeSelect.value;
    const selectedMilk = milkSelect.value;

    
    let extraShots = parseInt(shotsInput.value, 10);
    if (isNaN(extraShots) || extraShots < 0) {
        extraShots = 0;
        shotsInput.value = 0;
    } else if (extraShots > 4) {
        extraShots = 4;
        shotsInput.value = 4;
    }

    const sizeCost = SIZE_PRICES[selectedSize] ?? 0;
    const milkCost = MILK_PRICES[selectedMilk] ?? 0;
    const shotsCost = extraShots * EXTRA_SHOT_PRICE;

    const total = BASE_PRICE + sizeCost + milkCost + shotsCost;

    resultEl.textContent = `Total: UGX ${total.toLocaleString()}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const sizeSelect = document.getElementById("size");
    const milkSelect = document.getElementById("milk");
    const shotsInput = document.getElementById("shots");
    const contactForm = document.querySelector(".contact-form");

    if (sizeSelect && milkSelect && shotsInput) {
        sizeSelect.addEventListener("change", calculateCoffeeTotal);
        milkSelect.addEventListener("change", calculateCoffeeTotal);
        shotsInput.addEventListener("input", calculateCoffeeTotal);
    }

    if (contactForm) {
        const status = document.getElementById("contact-form-status");
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const formEndpoint = contactForm.action;

        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            if (formEndpoint.includes("YOUR_FORM_ID")) {
                status.textContent = "This form is not connected yet. Add your Formspree endpoint to the form action in contact.html.";
                status.hidden = false;
                return;
            }

            status.textContent = "Sending your message...";
            status.hidden = false;
            submitButton.disabled = true;

            try {
                const response = await fetch(formEndpoint, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error(`Formspree returned status ${response.status}`);
                }

                contactForm.reset();
                status.textContent = "Thanks! Your message has been sent.";
            } catch (error) {
                console.error("Unable to send the contact form:", error);
                status.textContent = "Your message could not be sent. Check the Formspree ID and your internet connection, then try again.";
            } finally {
                submitButton.disabled = false;
            }
        });
    }
});

function revealSecretItem() {
    const resultEl = document.getElementById("secret-result");
    if (!resultEl) return;

    const specials = [
        "Honey Cinnamon Cortado",
        "Salted Caramel Cold Brew",
        "Brown Sugar Vanilla Latte",
        "Dark Mocha with Orange"
    ];
    const today = new Date().getDate();
    resultEl.textContent = `Today's secret item: ${specials[today % specials.length]}`;
}