const rangeSlider = document.querySelector(".slider__input");
const imgSlider = document.querySelector(".slider__image");

imgSlider.style = `
      transition: 300ms linear;
`;

rangeSlider.addEventListener("mousemove", _.debounce(onRangeMove, 20));
function onRangeMove(event) {
  let inputValue = event.target.value;
  imgSlider.style.maxWidth = `${inputValue}%`;
}



const box = document.querySelector("#box");

window.addEventListener("mousemove", _.throttle(onMoveCursor, 150));
function onMoveCursor(event) {
  const cursorX = event.clientX;
  const cursorY = event.clientY;

  const centerBox = 5;

  box.style.left = `${cursorX - centerBox}px`;
  box.style.top = `${cursorY - centerBox}px`;
}
