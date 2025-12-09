const btn = document.getElementById("submitBtn");
const input = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

btn.addEventListener("click", function() {
  const name = input.value;
  if (name === "") {
    greeting.innerText = "Please enter your name!";
  } else {
    greeting.innerText = "Hello, " + name + "!";
    document.body.style.backgroundColor = getRandomColor();
    greeting.style.color = getRandomColor();
  }
});
