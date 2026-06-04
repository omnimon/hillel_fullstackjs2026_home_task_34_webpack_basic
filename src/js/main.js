import "../scss/style.scss";
import { debounce } from "lodash-es";

const handleResize = debounce(() => {
  console.log(`Window width: ${window.innerWidth}px`);
}, 300);

window.addEventListener("resize", handleResize);

console.log("Webpack is working");
