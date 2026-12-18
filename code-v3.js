//========Utils==========
function setCookie(name, value, minutes) {
	var d = new Date();
	d.setTime(d.getTime() + minutes * 60000);
	var expires = "expires=" + d.toUTCString();
	document.cookie = name + "=" + value + ";" + expires + ";path=/";
}
function getCookie(name) {
	var value = "; " + document.cookie;
	var parts = value.split("; " + name + "=");
	if(parts.length === 2) {
		return parts.pop().split(";").shift();
	}
	return "";
}
function alertPro(message, type) {
	var borderColors = {
		success: "#4ade80",
		error: "#f87171",
		warning: "#facc15",
		info: "#60a5fa"
	};
	setTimeout(function() {
		var toast = document.createElement("div");
		var container = document.getElementById("toast-container");
		toast.textContent = message;
		toast.style.cssText = "background:rgba(25,28,32,.97);" + "color:#fff;padding:15px 20px;" + "border-radius:12px;" + "border-left:4px solid " + (borderColors[type || "success"] || borderColors.success) + ";" + "box-shadow:0 8px 25px #0006;" + "font:15px/1.6 sans-serif;" + "overflow-wrap:anywhere;" + "opacity:0;transform:translateY(-15px);" + "transition:all .35s ease;margin-bottom:10px;";
		if(!container) {
			container = document.createElement("div");
			container.id = "toast-container";
			container.style.cssText = "position:fixed;top:20px;left:50%;" + "transform:translateX(-50%);" + "width:calc(100% - 40px);" + "max-width:400px;z-index:99999;";
			document.body.appendChild(container);
		}
		container.appendChild(toast);
		toast.addEventListener("click", function() {
			if(toast.parentNode) {
				toast.parentNode.removeChild(toast);
			}
			if(!container.children.length && container.parentNode) {
				container.parentNode.removeChild(container);
			}
		}, false);
		var startX = 0;
		var currentX = 0;
		toast.addEventListener("touchstart", function(e) {
			startX = e.touches[0].clientX;
			toast.style.background = "rgba(75,35,85,.97)";
		}, false);
		toast.addEventListener("touchmove", function(e) {
			currentX = e.touches[0].clientX - startX;
			if(Math.abs(currentX) > 5) {
				e.preventDefault();
				toast.style.transition = "none";
				toast.style.transform = "translateX(" + currentX + "px)";
				toast.style.opacity = Math.max(0, 1 - Math.abs(currentX) / 150);
			}
		}, false);
		toast.addEventListener("touchend", function() {
			if(Math.abs(currentX) > 80) {
				toast.style.transition = "all .25s ease";
				toast.style.transform = "translateX(" + (currentX > 0 ? "120%" : "-120%") + ")";
				toast.style.opacity = "0";
				setTimeout(function() {
					if(toast.parentNode) {
						toast.parentNode.removeChild(toast);
					}
					if(!container.children.length && container.parentNode) {
						container.parentNode.removeChild(container);
					}
				}, 250);
			} else {
				toast.style.transition = "all .25s ease";
				toast.style.transform = "translateY(0)";
				toast.style.opacity = "1";
			}
			currentX = 0;
		}, false);
		setTimeout(function() {
			toast.style.opacity = "1";
			toast.style.transform = "translateY(0)";
		}, 20);
		setTimeout(function() {
			toast.style.opacity = "0";
			toast.style.transform = "translateY(-15px)";
			setTimeout(function() {
				if(toast.parentNode) {
					toast.parentNode.removeChild(toast);
				}
				if(!container.children.length && container.parentNode) {
					container.parentNode.removeChild(container);
				}
			}, 350);
		}, 5000);
	}, 0);
}
function copyText(data) {
	var t = document.createElement("textarea");
	var p = typeof data === "string" ? data : JSON.stringify(data, null, 2);
	t.value = p;
	document.body.appendChild(t);
	t.focus();
	t.select();

	var copied = false;
	try {
		copied = document.execCommand("copy");
	} catch (e) {
		copied = false;
	}

	document.body.removeChild(t);

	if (copied) {
		var msg = p.length < 50 ? p : "تم النسخ";
		if (typeof alertPro === "function") return alertPro(msg);
		alert(msg);
	} else {
		prompt("لم يتم النسخ تلقائيًا. انسخ النص يدويًا:", p);
	}
}

function timeSince(date) {
	if(!date) return "-";
	var m = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
	if(m < 0) return "منذ لحظات";
	if(m < 60) return m + " ثانية";
	if(m < 3600) return Math.floor(m / 60) + " دقيقة";
	if(m < 86400) return Math.floor(m / 3600) + " ساعة";
	var days = Math.floor(m / 86400);
	var hours = Math.floor((m % 86400) / 3600);
	return days + " يوم" + (hours > 0 ? " " + hours + " ساعة" : "");
}

function diffDays(date) {
	return Math.ceil((new Date(date) - new Date().setHours(0, 0, 0, 0)) / 86400000);
}

function getDate(days) {
	var date = new Date();
	date.setDate(date.getDate() - days);
	return date.toLocaleDateString("en-US", {
		month: "short",
		day: "2-digit",
		year: "numeric"
	}).replace(",", "").replace(" ", "/").replace(" ", "/").toLowerCase();
}

function checkDate(v) {
	return /^\d{2}\/\d{2}\/\d{4}$|^[a-zA-Z]{3}\/\d{1,2}\/\d{4}$/i.test(v);
}

function timeToSeconds(date) {
	return Math.floor((Date.now() - new Date(date.replace(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, "$2/$1/$3")).getTime()) / 1000);
}

function sortTable(n, th) {
	var table = th.closest("table");
	var rows = Array.from(table.rows).slice(1);
	var dir = table.getAttribute("data-dir") === "asc" ? "desc" : "asc";
	rows.sort(function(a, b) {
		var x = a.cells[n].title || a.cells[n].innerText;
		var y = b.cells[n].title || b.cells[n].innerText;
		x = checkDate(x) ? (timeToSeconds(x) / 86400).toFixed(0) : x;
		y = checkDate(y) ? (timeToSeconds(y) / 86400).toFixed(0) : y;
		if(!isNaN(x) && x.trim() !== "" && !isNaN(y) && y.trim() !== "") {
			return dir === "asc" ? parseFloat(x) - parseFloat(y) : parseFloat(y) - parseFloat(x);
		}
		if(x === "-" || x === "غير معروف") x = "";
		if(y === "-" || y === "غير معروف") y = "";
		return dir === "asc" ? x.localeCompare(y, undefined, {
			numeric: true
		}) : y.localeCompare(x, undefined, {
			numeric: true
		});
	});
	var tbody = table.tBodies[0];
	rows.forEach(function(r) {
		tbody.appendChild(r);
	});
	table.setAttribute("data-dir", dir);

	var badge = document.getElementById("sortDirectionBadge");
	if (badge) {
		badge.textContent = "الفرز: " + (dir === "asc" ? "تصاعدي ↑" : "تنازلي ↓");
	}
}

function intSortTable() {
	var ths = document.querySelectorAll("table thead th");
	for (var i = 0; i < ths.length; i++) {
		ths[i].onclick = (function(index) {
			return function() {
				var t = this.closest("table");
				sortTable(index, this);
				if (t) {
					t._sortCol = index;
					t._sortDir = t.getAttribute("data-dir");
				}
			};
		})(i);
	}
}

function reapplySort(t) {
	if (typeof t === "string") t = document.getElementById(t);
	if (!t || t._sortCol === undefined || !t._sortDir) return;
	var th = t.querySelectorAll("thead th")[t._sortCol];
	if (!th || !t.tBodies[0] || !t.tBodies[0].rows.length) return;
	t.setAttribute("data-dir", t._sortDir === "asc" ? "desc" : "asc");
	sortTable(t._sortCol, th);
}

function sortKeys(data) {
	return Object.keys(data).sort(function(a, b) {
		var n1 = a.match(/\d+$/);
		var n2 = b.match(/\d+$/);
		if(n1 && n2) return Number(n1[0]) - Number(n2[0]);
		if(n1) return 1;
		if(n2) return -1;
		return a.localeCompare(b);
	}).reduce(function(obj, key) {
		obj[key] = data[key];
		return obj;
	}, {});
}
function sortObject(obj, desc) {
    return Object.fromEntries(Object.entries(obj).sort(function(a, b) {
        return String(a[1]).localeCompare(String(b[1]), undefined, {numeric:true}) * (desc ? -1 : 1);
    }));
}
function getJson(url, callback) {
    return new Promise(function(resolve) {
        var x = new XMLHttpRequest();
        x.open("GET", url, true);
        x.onload = function() {
            var result = {};
            if (x.status === 200) {
                try {
                    result = JSON.parse(x.responseText);
                } catch (e) {}
            }
            resolve(result);
            if (callback) callback(result);
        };
        x.onerror = function() {
            resolve({});
            if (callback) callback({});
        };
        x.send();
    });
}
function getText(url, callback) {
    return new Promise(function(resolve) {
        var x = new XMLHttpRequest();
        x.open("GET", url, true);
        x.onload = function() {
            var t = x.status === 200 ? x.responseText : "";
            resolve(t);
            if (callback) callback(t);
        };
        x.onerror = function() {
            resolve("");
            if (callback) callback("");
        };
        x.send();
    });
}
function toggleSwitch(cb) {
	var id = cb.getAttribute('data-target');
	var el = document.getElementById(id);
	if(el) el.style.display = cb.checked ? '' : 'none';
	var states = JSON.parse(localStorage.getItem('switchStates') || '{}');
	states[id] = cb.checked;
	localStorage.setItem('switchStates', JSON.stringify(states));
}

function intSwitch() {
	var states = JSON.parse(localStorage.getItem('switchStates') || '{}');
	var switches = document.querySelectorAll('input[data-target]');

	for(var i = 0; i < switches.length; i++) {
		var cb = switches[i];
		var id = cb.getAttribute('data-target');
		var el = document.getElementById(id);
		if(!el) continue;
		cb.checked = states[id] === undefined ? cb.checked : states[id];
		el.style.display = cb.checked ? '' : 'none';
		cb.addEventListener('change', function() {
			toggleSwitch(this);
		});
	}
}

function prepareNote(t) {
	var start = 'note="';
	if(t.indexOf(start) === -1) return "{}";
	t = t.slice(t.indexOf(start) + start.length, t.lastIndexOf('"'));
	t = t.replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
	t = t.replace(/\\([0-9A-Fa-f]{2})/g, "%$1");
	t = t.replace(/\\(["?$])/g, "$1");
	t = t.replace(/\\(?=[\r\n])/g, "").replace(/[\r\n\t]|\\[nrt]/g, "");
	t = t.replace(/[\r\n]/g, "");
	return decodeURIComponent(t);
}

function downloadTxt(text, fileName) {
	var a = document.createElement("a");
	a.href = URL.createObjectURL(new Blob([text], {
		type: "text/plain"
	}));
    if(fileName.indexOf(".txt") === -1) fileName += ".txt";
	a.download = fileName;
	a.click();
	URL.revokeObjectURL(a.href);
}
function fixEscape(t) {
	var k = ["\\", "\"", "\n", "\r", "\t", "$", "?"];
	var v = ["\\\\", "\\\"", "\\n", "\\r", "\\t", "\\$", "\\?"];

	for(var i = 0; i < k.length; i++) {
		t = t.split(k[i]).join(v[i]);
	}
	return t;
}

function encodeMikrotikStr(str) {
    var escapes = {
        '"': '\\"',
        '\\': '\\\\',
        '$': '\\$',
        '?': '\\?',
        '\n': '\\n',
        '\r': '\\r',
        '\t': '\\t'
    };
    return '"' + str.split('').map(function(ch) {
        return ch.charCodeAt(0) > 127 ? ch : (escapes[ch] || ch);
    }).join('') + '"';
}
function toMikrotikArray(obj) {
    if(obj === null) return '[]';
    if(obj === undefined) return '[:nothing]';
    if(typeof obj === "number" && !isFinite(obj)) return '[:tonum ' + obj + "]";
    if(typeof obj === "number" && !Number.isInteger(obj)) return Math.trunc(obj);
    if(typeof obj === "string") return encodeMikrotikStr(obj);
    if(typeof obj !== "object") return obj.toString();
    if(Array.isArray(obj)) return "{" + obj.map(toMikrotikArray).join(";") + "}";
    var pairs = [];
    for(var key in obj) {
        if(obj.hasOwnProperty(key)) {
            var mKey = /^[A-Za-z0-9_-]+$/.test(key) ? '"' + key + '"' : encodeMikrotikStr(key);
            pairs.push(mKey + "=" + toMikrotikArray(obj[key]));
        }
    }
    return "{\n" + pairs.join(";\n") + "\n}";
}
function mikrotikUnescape(input) {
    if(typeof input !== 'string') return '';
    var result = '';
    var i = 0;
    var len = input.length;
    while(i < len) {
        var char = input[i];
        if(char === '\\') {
            if(i + 1 < len) {
                var nextChar = input[i + 1];
                if(nextChar === '_') {
                    result += ' ';
                    i += 2;
                    continue;
                }
                if(nextChar === '"') {
                    result += '"';
                    i += 2;
                    continue;
                } else if(nextChar === '\\') {
                    result += '\\';
                    i += 2;
                    continue;
                } else if(nextChar === '$') {
                    result += '$';
                    i += 2;
                    continue;
                } else if(nextChar === '?') {
                    result += '?';
                    i += 2;
                    continue;
                } else if(nextChar === 'n') {
                    result += '\n';
                    i += 2;
                    continue;
                } else if(nextChar === 'r') {
                    result += '\r';
                    i += 2;
                    continue;
                } else if(nextChar === 't') {
                    result += '\t';
                    i += 2;
                    continue;
                } else if(nextChar === '\n' || (nextChar === '\r' && input[i + 2] === '\n')) {
                    i += (nextChar === '\r') ? 3 : 2;
                    while(i < len && (input[i] === ' ' || input[i] === '\t')) {
                        i++;
                    }
                    continue;
                } else if(nextChar === 'x' && i + 3 < len) {
                    var hex = input.substring(i + 2, i + 4);
                    result += String.fromCharCode(parseInt(hex, 16));
                    i += 4;
                    continue;
                }
            }
            result += '\\';
            i++;
        } else {
            result += char;
            i++;
        }
    }
    result = result.replace(/\\\r?\n\s*/g, "");
    try {
        return result;
        //result = result.replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
        //result = result.replace(/\\([0-9A-Fa-f]{2})/g, "%$1");
        //return decodeURIComponent(result);
    } catch (e) {}

    return result;
}

function encode(text) {
    var out = "";
    for(var i = 0; i < text.length; i++) {
        var ch = text.charAt(i);
        var code = ch.charCodeAt(0);
        if(code <= 127) {
            out += ch;
        } else {
            if(code >= 0xD800 && code <= 0xDBFF && i + 1 < text.length) {
                ch += text.charAt(++i);
            }
            out += encodeURIComponent(ch).replace(/%/g, "\\");
        }
    }
    return out;
}

function decode(text) {
    text = text.replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
    var restoredText = text.replace(/\\([0-9A-Fa-f]{2})/g, "%$1");
    return decodeURIComponent(restoredText);
}

function decodeHexBytes(text) {
    text = text.replace(/\\\r?\n\s*/g, "");

    return text.replace(/(\\[0-9A-Fa-f]{2})+/g, function(match) {
        var hexArray = match.match(/[0-9A-Fa-f]{2}/g);
        if(!hexArray) return match;

        var bytes = new Uint8Array(hexArray.map(function(h) {
            return parseInt(h, 16);
        }));

        try {
            var utf8 = new TextDecoder("utf-8").decode(bytes);
            if(utf8.indexOf("\ufffd") === -1) return utf8;
        } catch(e) {}

        try {
            return new TextDecoder("windows-1256").decode(bytes);
        } catch(e) {
            return match;
        }
    });
}
function loadScript(src, callback) {
	if(!document.querySelector('script[src="' + src + '"]')) {
		var script = document.createElement("script");
		script.type = "text/javascript";
		script.src = src;
		if(callback) {
			script.onload = callback;
			script.onreadystatechange = callback;
		}
		document.head.appendChild(script);
	}
}
async function getData(url) {
    var text = await getText(url);
    var p = {};

    try {
        p = JSON.parse(text);
    } catch (e) {
        try {
            p = JSON.parse(text.slice(text.indexOf("{"), text.indexOf("$" + "(endif)")));
        } catch (e) {}
    }

    Object.keys(p).forEach(function(key) {
       if(typeof window[key]==="undefined") return;
        window[key] = p[key];
    });

    return p;
}
//========Github==========
//const pass = {};
async function getGithubText(fileName) {
	const res = await fetch(pass.url + "/" + fileName, {
		headers: {
			Authorization: "Bearer " + pass.token
		}
	});
	const data = await res.json();

	return new TextDecoder().decode(
		Uint8Array.from(atob(data.content), function(c) {
			return c.charCodeAt(0);
		})
	);
}

async function getGithubJson(fileName) {
	return JSON.parse(await getGithubText(fileName));
}

async function updateGithub(fileName, content) {
	const res = await fetch(pass.url + "/" + fileName, {
		headers: {
			Authorization: "Bearer " + pass.token
		}
	});
	const data = await res.json();

	const putRes = await fetch(pass.url + "/" + fileName, {
		method: "PUT",
		headers: {
			Authorization: "Bearer " + pass.token,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			message: "Update " + fileName,
			content: btoa(unescape(encodeURIComponent(content))),
			sha: data.sha
		})
	});

	if (!putRes.ok) throw new Error((await putRes.json()).message);

	return await putRes.json();
}

async function createGithub(fileName, content) {
	const res = await fetch(pass.url + "/" + fileName, {
		method: "PUT",
		headers: {
			Authorization: "Bearer " + pass.token,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			message: "Create " + fileName,
			content: btoa(unescape(encodeURIComponent(content)))
		})
	});

	const data = await res.json();

	if (!res.ok) throw new Error(data.message);

	return data;
}

async function deleteGithub(fileName) {
	const res = await fetch(pass.url + "/" + fileName, {
		headers: {
			Authorization: "Bearer " + pass.token
		}
	});
	const data = await res.json();

	const delRes = await fetch(pass.url + "/" + fileName, {
		method: "DELETE",
		headers: {
			Authorization: "Bearer " + pass.token,
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			message: "Delete " + fileName,
			sha: data.sha
		})
	});

	const result = await delRes.json();

	if (!delRes.ok) throw new Error(result.message);

	return result;
}

async function intGitHub(data, fileName) {
	const response = await getGithubText(fileName);
	const string = typeof data === "string" ? data : JSON.stringify(data, null, 2);

	if (string !== response) {
		const result = await updateGithub(fileName, string);
		console.log(result.commit.message);
	} 
}

async function getGitHubTree() {
	try {
		var response = await fetch(pass.trees, {
			headers: {
				"Accept": "application/vnd.github+json",
				"Authorization": "Bearer " + pass.token
			}
		});

		if (!response.ok) throw new Error("getGitHubTree HTTP Error: " + response.status);

		var data = await response.json();

		if (data.truncated) throw new Error("Tree is truncated");

		return Object.fromEntries(
			data.tree.map(function(item) {
				return [
					item.path,
					item.type === "blob" ? "file" : "dir"
				];
			})
		);
	} catch (e) {
		console.error(e.message);
		return null;
	}
}

async function getBigText(name) {
    const res = await fetch(pass.url + "/" + name, {
        headers: {
            Authorization: "Bearer " + pass.token
        }
    });
    if (!res.ok) throw new Error("Metadata fetch failed: " + res.status);

    const data = await res.json();
    const fileRes = await fetch(data.download_url);
    if (!fileRes.ok) throw new Error("Download failed: " + fileRes.status);

    return fileRes.text();
}

async function getBigJson(fileName) {
    return JSON.parse(await getBigText(fileName));
}
