var xhr = new XMLHttpRequest();
xhr.open("GET", "https://raw.githubusercontent.com/hisham-algharsi/my-first-project1/main/code-v2.js", false);

try {
    xhr.send();
    if (xhr.status === 200) window.eval(xhr.responseText);
} catch (e) {
    console.log(e);
}
alertPro("load file code-v2.js");
