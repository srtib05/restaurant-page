/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/index.html"
/*!************************!*\
  !*** ./src/index.html ***!
  \************************/
(module) {

module.exports = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>restaurant page</title>\n    <link rel=\"stylesheet\" href=\"styles.css\">\n    <script type=\"module\" src=\"index.mjs\" defer></script><link rel=\"stylesheet\" href=\"index.css\">\n</head>\n<body>\n    <header>\n        <nav id=\"nav-buttons\">\n            <button>Home</button>\n            <button>Menu</button>\n            <button>About</button>\n        </nav>\n    </header>\n\n    <div id=\"content\"></div>\n</body>\n</html>";

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n\n\nconst contentContainer = document.getElementById(\"content\");\n\nconst navButtons = document.getElementById(\"nav-buttons\")\n\nnavButtons.addEventListener(\"click\", (e) =>{\n    contentContainer.replaceChildren()\n\n    const clickedButton = e.target.closest(\"button\")\n    \n    if (clickedButton.textContent.includes(\"Home\")){\n        homeDisplay()\n    }\n\n    else if (clickedButton.textContent.includes(\"Menu\")){\n        menuDisplay()\n    }\n\n    else if (clickedButton.textContent.includes(\"About\")){\n        aboutDisplay()\n    }\n\n    else if (!clickedButton) return;\n})\n\nfunction homeDisplay() {\n    const header = document.createElement(\"h1\");\n    header.textContent = \"This is a home header\"\n\n    contentContainer.append(header);\n\n    const text = document.createElement(\"p\");\n    text.textContent = \"blah blah blah this is a paragraph in the home tab\"\n\n    contentContainer.append(text);\n}\n\nfunction menuDisplay() {\n    const header = document.createElement(\"h1\");\n    header.textContent = \"This is a menu header\"\n\n    contentContainer.append(header);\n\n    const text = document.createElement(\"p\");\n    text.textContent = \"blah blah blah this is a paragraph in the menu tab\"\n\n    contentContainer.append(text);\n}\n\nfunction aboutDisplay() {\n    const header = document.createElement(\"h1\");\n    header.textContent = \"This is an about header\"\n\n    contentContainer.append(header);\n\n    const text = document.createElement(\"p\");\n    text.textContent = \"blah blah blah this is a paragraph in the about tab\"\n\n    contentContainer.append(text);\n}\n\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6IjtBQUFzQjs7QUFFdEI7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxDQUFDOztBQUVEO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTs7QUFFQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL2luZGV4LmpzPzhkYWYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFwiLi9zdHlsZXMuY3NzXCI7XG5cbmNvbnN0IGNvbnRlbnRDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbnRlbnRcIik7XG5cbmNvbnN0IG5hdkJ1dHRvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm5hdi1idXR0b25zXCIpXG5cbm5hdkJ1dHRvbnMuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChlKSA9PntcbiAgICBjb250ZW50Q29udGFpbmVyLnJlcGxhY2VDaGlsZHJlbigpXG5cbiAgICBjb25zdCBjbGlja2VkQnV0dG9uID0gZS50YXJnZXQuY2xvc2VzdChcImJ1dHRvblwiKVxuICAgIFxuICAgIGlmIChjbGlja2VkQnV0dG9uLnRleHRDb250ZW50LmluY2x1ZGVzKFwiSG9tZVwiKSl7XG4gICAgICAgIGhvbWVEaXNwbGF5KClcbiAgICB9XG5cbiAgICBlbHNlIGlmIChjbGlja2VkQnV0dG9uLnRleHRDb250ZW50LmluY2x1ZGVzKFwiTWVudVwiKSl7XG4gICAgICAgIG1lbnVEaXNwbGF5KClcbiAgICB9XG5cbiAgICBlbHNlIGlmIChjbGlja2VkQnV0dG9uLnRleHRDb250ZW50LmluY2x1ZGVzKFwiQWJvdXRcIikpe1xuICAgICAgICBhYm91dERpc3BsYXkoKVxuICAgIH1cblxuICAgIGVsc2UgaWYgKCFjbGlja2VkQnV0dG9uKSByZXR1cm47XG59KVxuXG5mdW5jdGlvbiBob21lRGlzcGxheSgpIHtcbiAgICBjb25zdCBoZWFkZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIik7XG4gICAgaGVhZGVyLnRleHRDb250ZW50ID0gXCJUaGlzIGlzIGEgaG9tZSBoZWFkZXJcIlxuXG4gICAgY29udGVudENvbnRhaW5lci5hcHBlbmQoaGVhZGVyKTtcblxuICAgIGNvbnN0IHRleHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICB0ZXh0LnRleHRDb250ZW50ID0gXCJibGFoIGJsYWggYmxhaCB0aGlzIGlzIGEgcGFyYWdyYXBoIGluIHRoZSBob21lIHRhYlwiXG5cbiAgICBjb250ZW50Q29udGFpbmVyLmFwcGVuZCh0ZXh0KTtcbn1cblxuZnVuY3Rpb24gbWVudURpc3BsYXkoKSB7XG4gICAgY29uc3QgaGVhZGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICAgIGhlYWRlci50ZXh0Q29udGVudCA9IFwiVGhpcyBpcyBhIG1lbnUgaGVhZGVyXCJcblxuICAgIGNvbnRlbnRDb250YWluZXIuYXBwZW5kKGhlYWRlcik7XG5cbiAgICBjb25zdCB0ZXh0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgdGV4dC50ZXh0Q29udGVudCA9IFwiYmxhaCBibGFoIGJsYWggdGhpcyBpcyBhIHBhcmFncmFwaCBpbiB0aGUgbWVudSB0YWJcIlxuXG4gICAgY29udGVudENvbnRhaW5lci5hcHBlbmQodGV4dCk7XG59XG5cbmZ1bmN0aW9uIGFib3V0RGlzcGxheSgpIHtcbiAgICBjb25zdCBoZWFkZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIik7XG4gICAgaGVhZGVyLnRleHRDb250ZW50ID0gXCJUaGlzIGlzIGFuIGFib3V0IGhlYWRlclwiXG5cbiAgICBjb250ZW50Q29udGFpbmVyLmFwcGVuZChoZWFkZXIpO1xuXG4gICAgY29uc3QgdGV4dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgIHRleHQudGV4dENvbnRlbnQgPSBcImJsYWggYmxhaCBibGFoIHRoaXMgaXMgYSBwYXJhZ3JhcGggaW4gdGhlIGFib3V0IHRhYlwiXG5cbiAgICBjb250ZW50Q29udGFpbmVyLmFwcGVuZCh0ZXh0KTtcbn1cblxuXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
