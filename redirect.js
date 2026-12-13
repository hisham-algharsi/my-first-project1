document.addEventListener("DOMContentLoaded", function() {
 setTimeout(function() {
	if (typeof setCookie === "undefined" && document.body.innerHTML.length <= 3000) {
		var num = 20;
		document.body.innerHTML =
			'<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#070b12;color:#f1f5f9;font-family:sans-serif;padding:20px;text-align:center;">' +
			'<div style="background:#0c121d;border:1px solid rgba(148,163,184,0.2);padding:28px;border-radius:16px;max-width:420px;width:100%;">' +
			'<h2 style="margin:0 0 10px;border:0;padding:0;justify-content:center;">سيتم التحويل خلال <span id="redirCount">' + num + '</span> ثوانٍ</h2>' +
			'<p style="color:#94a3b8;font-size:14px;margin:0 0 18px;">لم يتم تحميل ملف الجلسة بالكامل.</p>' +
			'<a href="../index.html" style="display:inline-block;padding:9px 18px;border-radius:10px;background:#0284c7;color:#fff;text-decoration:none;font-weight:bold;">الانتقال الآن</a>' +
			'</div></div>';
		var timer = setInterval(function() {
			num--;
			var c = document.getElementById("redirCount");
			if (c) c.textContent = Math.max(0, num);
			if (num <= 0) {
				clearInterval(timer);
				location.href = "../index.html";
			}
		}, 1000);
	}
}, 3000);
}, false);
