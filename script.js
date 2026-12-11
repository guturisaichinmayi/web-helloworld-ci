function msg() { return "OK"; }
function show() { document.getElementById("msg").textContent = msg(); }
if (typeof module !== "undefined") module.exports = { msg };
