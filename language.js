const language = navigator.languages?.[0] ?? navigator.language ?? "";
const page = /^ja(?:-|$)/i.test(language) ? "./ja/" : "./en/";
window.location.replace(page);
