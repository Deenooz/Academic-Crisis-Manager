document
    .getElementById("generateBtn")
    .addEventListener("click", async () => {

        const issue =
            document.getElementById("userIssue").value;

        const result =
            document.getElementById("result");

        result.innerHTML =
            "Generating recovery plan...";

        try {

            const response =
                await fetch(
                    "http://localhost:4000/api/recovery-plan",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body: JSON.stringify({
                            userIssue: issue
                        })
                    }
                );

            const data =
                await response.json();

            result.innerHTML =
                data.recoveryPlan;

        } catch (error) {

            result.innerHTML =
                error.message;

        }

    });