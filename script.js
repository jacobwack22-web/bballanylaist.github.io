document.addEventListener("DOMContentLoaded", function () {
	const themeToggle = document.getElementById("theme-toggle");
	const savedTheme = localStorage.getItem("theme");

	if (savedTheme === "light") {
		document.body.classList.add("light-mode");
		if (themeToggle) themeToggle.textContent = "Dark Mode";
	}

	if (themeToggle) {
		themeToggle.addEventListener("click", function () {
			document.body.classList.toggle("light-mode");
			const isLight = document.body.classList.contains("light-mode");
			themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
			localStorage.setItem("theme", isLight ? "light" : "dark");
		});
	}

	const quizForm = document.getElementById("bball-quiz");
	if (quizForm) {
		quizForm.addEventListener("submit", function (event) {
			event.preventDefault();

			let score = 0;
			const total = 3;
			const q1 = document.querySelector('input[name="q1"]:checked');
			const q2 = document.querySelector('input[name="q2"]:checked');
			const q3 = document.querySelector('input[name="q3"]:checked');

			if (q1 && q1.value === "1891") score++;
			if (q2 && q2.value === "peach") score++;
			if (q3 && q3.value === "1984") score++;

			const resultDiv = document.getElementById("quiz-result");
			if (resultDiv) {
				resultDiv.textContent = `You scored ${score} out of ${total}! ${
					score === total
						? "Hall of Fame knowledge!"
						: "Keep exploring the site to learn more!"
				}`;
			}
		});
	}
});

// jQuery features: accordion and live contract search.
if (window.jQuery) {
	$(document).ready(function () {
		$(".accordion-header").click(function () {
			$(this).next(".accordion-body").slideToggle(250);
		});

		$("#contract-search").on("keyup", function () {
			const value = $(this).val().toLowerCase();
			$("#contracts-table tbody tr").filter(function () {
				$(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
			});
		});
	});
}
