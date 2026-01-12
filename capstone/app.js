function calculateResult() {
    const answers = document.querySelectorAll('input[type="radio"]:checked');
    if (answers.length < 12) {
        alert("Please answer all questions!");
        return;
    }

    const scores = {
        anger: 0,
        passion: 0,
        happiness: 0,
        calm: 0,
        sadness: 0,
        mysterious: 0
    };

    answers.forEach(answer => {
        scores[answer.value]++;
    });

    let result = Object.keys(scores).reduce((a, b) =>
        scores[a] > scores[b] ? a : b
    );

    const resultData = {
        anger: {
            title: "🔥 Anger",
            img: "https://i.imgur.com/8QfQJgN.png",
            desc: "You feel emotions intensely and react strongly to situations."
        },
        passion: {
            title: "❤️ Passion",
            img: "file:///Users/avmills07/Downloads/Personality%20results.png",
            desc: "You are driven, motivated, and full of ambition."
        },
        happiness: {
            title: "😊 Happiness",
            img: "file:///Users/avmills07/Downloads/Personality%20results-2.png",
            desc: "You spread positivity and joy wherever you go."
        },
        calm: {
            title: "🌊 Calm",
            img: "file:///Users/avmills07/Downloads/Personality%20results-3.png",
            desc: "You are peaceful, balanced, and grounded."
        },
        sadness: {
            title: "🌧️ Sadness",
            img: "file:///Users/avmills07/Downloads/Personality%20results-4.png",
            desc: "You feel deeply and understand emotions well."
        },
        mysterious: {
            title: "🌙 Mysterious",
            img: "file:///Users/avmills07/Downloads/Personality%20results-5.png",
            desc: "You are thoughtful, complex, and intriguing."
        }
    };

    document.getElementById("resultTitle").textContent = resultData[result].title;
    document.getElementById("resultImage").src = resultData[result].img;
    document.getElementById("resultDescription").textContent = resultData[result].desc;

    document.getElementById("result").classList.remove("hidden");
}
