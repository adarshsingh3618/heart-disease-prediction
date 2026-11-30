const form = document.getElementById("predictionForm");

const loading = document.getElementById("loading");

const resultBox = document.getElementById("result");

const resultTitle = document.getElementById("resultTitle");

const resultIcon = document.getElementById("resultIcon");

const probabilityText =
    document.getElementById("probability");

const progressBar =
    document.getElementById("progressBar");

const resetBtn =
    document.getElementById("resetBtn");


/*
    Dataset ranges

    These are input ranges for the dataset,
    NOT medical diagnosis ranges.
*/

const ranges = {

    age: [29, 77],

    trestbps: [94, 200],

    chol: [126, 564],

    thalach: [71, 202],

    oldpeak: [0, 6.2]

};


function validateNumber(id) {

    const input = document.getElementById(id);

    const error =
        document.getElementById(id + "Error");

    const value = Number(input.value);

    const min = ranges[id][0];

    const max = ranges[id][1];


    if (value < min || value > max) {

        input.classList.add("invalid");

        error.textContent =
            `Please enter a value between ${min} and ${max}.`;

        return false;

    }


    input.classList.remove("invalid");

    error.textContent = "";

    return true;
}


/* Validate while typing */

Object.keys(ranges).forEach(function (id) {

    document
        .getElementById(id)
        .addEventListener("input", function () {

            validateNumber(id);

        });

});


/* Submit */

form.addEventListener("submit", async function (event) {

    event.preventDefault();


    /* Validate numeric fields */

    let valid = true;


    Object.keys(ranges).forEach(function (id) {

        if (!validateNumber(id)) {

            valid = false;

        }

    });


    if (!valid) {

        return;

    }


    /* Show loading */

    loading.classList.remove("hidden");

    resultBox.classList.add("hidden");


    /* Collect data */

    const data = {

        age:
            Number(
                document.getElementById("age").value
            ),

        sex:
            Number(
                document.getElementById("sex").value
            ),

        cp:
            Number(
                document.getElementById("cp").value
            ),

        trestbps:
            Number(
                document.getElementById("trestbps").value
            ),

        chol:
            Number(
                document.getElementById("chol").value
            ),

        fbs:
            Number(
                document.getElementById("fbs").value
            ),

        restecg:
            Number(
                document.getElementById("restecg").value
            ),

        thalach:
            Number(
                document.getElementById("thalach").value
            ),

        exang:
            Number(
                document.getElementById("exang").value
            ),

        oldpeak:
            Number(
                document.getElementById("oldpeak").value
            ),

        slope:
            Number(
                document.getElementById("slope").value
            ),

        ca:
            Number(
                document.getElementById("ca").value
            ),

        thal:
            Number(
                document.getElementById("thal").value
            )

    };


    try {

        const response = await fetch(
            "/predict",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(data)
            }
        );


        if (!response.ok) {

            throw new Error(
                "Prediction request failed"
            );

        }


        const result =
            await response.json();


        /* Hide loading */

        loading.classList.add("hidden");


        /* Show result */

        resultBox.classList.remove("hidden");


        const probability =
            result.probability * 100;


        probabilityText.textContent =
            probability.toFixed(2) + "%";


        progressBar.style.width =
            probability + "%";


        resultTitle.textContent =
            result.result;


        /* Result styling */

        if (result.prediction === 1) {

            resultIcon.textContent = "⚠️";

            resultIcon.style.background =
                "#fee2e2";

            resultIcon.style.color =
                "#dc2626";

        } else {

            resultIcon.textContent = "✓";

            resultIcon.style.background =
                "#dcfce7";

            resultIcon.style.color =
                "#16a34a";

        }


        /* Scroll to result */

        resultBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


    } catch (error) {

        loading.classList.add("hidden");

        resultBox.classList.remove("hidden");

        resultTitle.textContent =
            "Unable to connect to the API";

        probabilityText.textContent =
            "--";

        progressBar.style.width =
            "0%";

        console.error(error);

    }

});


/* Reset */

resetBtn.addEventListener("click", function () {

    form.reset();

    resultBox.classList.add("hidden");

    loading.classList.add("hidden");


    Object.keys(ranges).forEach(function (id) {

        const input =
            document.getElementById(id);

        const error =
            document.getElementById(id + "Error");

        input.classList.remove("invalid");

        error.textContent = "";

    });


    progressBar.style.width = "0%";

});