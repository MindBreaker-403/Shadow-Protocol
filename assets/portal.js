const API = "/api";

const challengeList = document.getElementById("challengeList");

async function loadChallenges() {
    try {
        const response = await fetch(`${API}/challenges.php`);
        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Challenge API unavailable.");
        }

        challengeList.innerHTML = "";

        data.challenges.forEach(challenge => {
            const card = document.createElement("article");
            card.className = "challenge-card";

            const code = document.createElement("div");
            code.className = "challenge-code";
            code.textContent = challenge.code;

            const title = document.createElement("h3");
            title.textContent = challenge.title;

            const category = document.createElement("small");
            category.textContent = challenge.category;

            const description = document.createElement("p");
            description.textContent = challenge.description;

            const form = document.createElement("form");
            form.className = "flag-form";

            const flagInput = document.createElement("input");
            flagInput.type = "text";
            flagInput.className = "player-input";
            flagInput.placeholder = "Enter discovered flag";
            flagInput.maxLength = 200;
            flagInput.required = true;
            flagInput.autocomplete = "off";
            flagInput.spellcheck = false;

            const submitButton = document.createElement("button");
            submitButton.type = "submit";
            submitButton.className = "portal-button";
            submitButton.textContent = "VERIFY FLAG";

            const result = document.createElement("p");
            result.className = "portal-message";
            result.setAttribute("aria-live", "polite");

            form.append(flagInput, submitButton);

            card.append(
                code,
                title,
                category,
                description,
                form,
                result
            );

            form.addEventListener("submit", async event => {
                event.preventDefault();

                const flag = flagInput.value.trim();

                if (!flag) {
                    result.textContent = "Enter a flag first.";
                    return;
                }

                submitButton.disabled = true;
                submitButton.textContent = "VERIFYING...";
                result.textContent = "";

                try {
                    const submission = await fetch(`${API}/submit.php`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            challenge: challenge.code,
                            flag: flag
                        })
                    });

                    const outcome = await submission.json();

                    if (!submission.ok) {
                        throw new Error(
                            outcome.message || "Verification failed."
                        );
                    }

                    result.textContent = outcome.message;

                    if (outcome.success) {
                        result.dataset.status = "success";
                        submitButton.textContent = "VERIFIED";
                    } else {
                        result.dataset.status = "error";
                        submitButton.disabled = false;
                        submitButton.textContent = "VERIFY FLAG";
                    }

                } catch (error) {
                    result.textContent =
                        error.message || "Verification unavailable.";

                    result.dataset.status = "error";
                    submitButton.disabled = false;
                    submitButton.textContent = "VERIFY FLAG";
                }
            });

            challengeList.appendChild(card);
        });

    } catch (error) {
        challengeList.textContent =
            "Unable to load missions. Check the API.";

        console.error("Challenge loading error:", error);
    }
}

window.addEventListener("DOMContentLoaded", loadChallenges);
