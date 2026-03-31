//your code here
const btn = document.getElementById("open-modal");
const modal = document.getElementById("newton-modal");
const closeBtn = document.querySelectorAll("#close, .cross");
const container = document.querySelector(".container");

btn.addEventListener("click", () => {
	modal.style.visibility = "visible";
	container.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
	modal.style.backgroundColor = "white";
});

closeBtn.forEach((btn) => {
	btn.addEventListener("click", () => {
		modal.style.visibility = "hidden";
		container.style.backgroundColor = ""
	});
});