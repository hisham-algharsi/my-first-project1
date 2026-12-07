var inputSearch = document.querySelector("input[suggestions]");
var suggestionsBox = document.querySelector(".suggestions-box");

function addSuggestion(n) {
    if (!n) return;

    var list = gcv("suggestionsList"), i;

    for (i = 0; i < list.length; i++) {
        if (list[i] === n) {
            list.splice(i, 1);
            break;
        }
    }

    list.unshift(n);
    scv("suggestionsList", list.slice(0, 10), 30);
}

function addItem(value, text) {
    if (!inputSearch || !suggestionsBox) return;

    var d = document.createElement("div");

    d.innerHTML = text || value;
    d.className = "item-option";

    d.addEventListener("mousedown", function(e) {
        e.preventDefault();
        inputSearch.value = value;
        suggestionsBox.style.display = "none";
    }, false);

    suggestionsBox.appendChild(d);
}

function gcv(n) {
    var a = document.cookie.split(';'), i, c;

    for (i = 0; i < a.length; i++) {
        c = a[i].replace(/^\s+|\s+$/g, '');

        if (c.indexOf(n + '=') === 0)
            return JSON.parse(decodeURIComponent(c.substring(n.length + 1)));
    }

    return [];
}

function scv(n, v, d) {
    var t = new Date();
    t.setTime(t.getTime() + d * 86400000);

    document.cookie = n + "=" + encodeURIComponent(JSON.stringify(v)) +
        ";expires=" + t.toUTCString() + ";path=/";
}

function flt() {
    if (!inputSearch || !suggestionsBox) return;

    var v = inputSearch.value.toLowerCase();
    var list = gcv("suggestionsList");
    var matches = 0;
    var i, item;

    suggestionsBox.innerHTML = "";

    for (i = 0; i < list.length; i++) {
        item = String(list[i]).toLowerCase();

        if (!v || item.indexOf(v) !== -1) {
            addItem(list[i], matches++ ? list[i] : list[i] + " (آخر عنصر)");
        }
    }

    suggestionsBox.style.display = matches ? "block" : "none";
}

function initAutoCompleteEvents() {
    if (!inputSearch || !suggestionsBox) return;

    inputSearch.addEventListener("focus", flt, false);
    inputSearch.addEventListener("input", flt, false);

    inputSearch.addEventListener("blur", function() {
        setTimeout(function() {
            suggestionsBox.style.display = "none";
        }, 200);
    }, false);
    var p = gcv("suggestionsList")[0];

    if (p) inputSearch.value = p;
}

document.addEventListener("DOMContentLoaded", function() {
    var b = document.createElement("div");
    b.className = "suggestions-box";

    inputSearch.parentNode.insertBefore(b, inputSearch.nextSibling);
    suggestionsBox = b;

   var s = document.createElement("style");
    s.textContent = ".suggestions-box {display:none;border:1px solid #3a3a5e;max-width:200px;position:absolute;background:#16213e;color:#fff;z-index:1000;}.item-option {padding:2px 5px;cursor:pointer;}.item-option:hover {background-color:#dc3545;}";
    document.head.appendChild(s);

inputSearch = document.querySelector("input[suggestions]");
    initAutoCompleteEvents();
}, false);
