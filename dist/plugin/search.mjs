//#endregion
//#region plugin/search/index.ts
var e = () => {
	let e, t, n, r, i, a, o, s;
	function c() {
		t = document.createElement("div"), t.classList.add("searchbox"), t.style.position = "absolute", t.style.top = "10px", t.style.right = "10px", t.style.zIndex = 10, t.innerHTML = "<input type=\"search\" class=\"searchinput\" placeholder=\"Search...\" style=\"vertical-align: top;\"/>", n = t.querySelector(".searchinput"), n.style.width = "240px", n.style.fontSize = "14px", n.style.padding = "4px 6px", n.style.color = "#000", n.style.background = "#fff", n.style.borderRadius = "2px", n.style.border = "0", n.style.outline = "0", n.style.boxShadow = "0 2px 18px rgba(0, 0, 0, 0.2)", n.style["-webkit-appearance"] = "none", e.getRevealElement().appendChild(t), n.addEventListener("keyup", function(e) {
			switch (e.keyCode) {
				case 13:
					e.preventDefault(), f(), o = !1;
					break;
				default: o = !0;
			}
		}, !1), u();
	}
	function l() {
		t || c(), t.style.display = "inline", n.focus(), n.select();
	}
	function u() {
		t || c(), t.style.display = "none", s && s.remove();
	}
	function d() {
		t || c(), t.style.display === "inline" ? u() : l();
	}
	function f() {
		if (o) {
			var t = n.value;
			t === "" ? (s && s.remove(), i = null) : (s ||= new p(e.getSlidesElement()), i = s.apply(t), a = 0);
		}
		i && (i.length && i.length <= a && (a = 0), i.length > a && (e.slide(i[a].h, i[a].v), a++));
	}
	function p(t, n) {
		var r = (typeof t == "string" ? document.getElementById(t) : t) || document.body, i = n || "EM", a = RegExp("^(?:" + i + "|SCRIPT|STYLE|NOSCRIPT|TEXTAREA|ASIDE|FORM)$"), o = [
			"#ff6",
			"#a0ffff",
			"#9f9",
			"#f99",
			"#f6f"
		], s = [], c = 0, l = "", u = [];
		this.setRegex = function(e) {
			if (e = e.trim(), !e) {
				l = "";
				return;
			}
			var t = e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			l = RegExp("(" + t + ")", "i");
		}, this.getRegex = function() {
			return l.toString().replace(/^\/\\b\(|\)\\b\/i$/g, "").replace(/\|/g, " ");
		}, this.hiliteWords = function(t) {
			if (!(t == null || !t) && l && !a.test(t.nodeName)) {
				if (t.hasChildNodes()) for (var n = 0; n < t.childNodes.length; n++) this.hiliteWords(t.childNodes[n]);
				if (t.nodeType == 3) {
					var r, d;
					if ((r = t.nodeValue) && (d = l.exec(r))) {
						for (var f = t; f != null && f.nodeName != "SECTION";) f = f.parentNode;
						if (!f || !d[0].length) return;
						for (var p = e.getIndices(f), m = u.length, h = !1, n = 0; n < m; n++) u[n].h === p.h && u[n].v === p.v && (h = !0);
						h || u.push(p), s[d[0].toLowerCase()] || (s[d[0].toLowerCase()] = o[c++ % o.length]);
						var g = document.createElement(i);
						g.setAttribute("data-reveal-search-highlight", ""), g.appendChild(document.createTextNode(d[0])), g.style.backgroundColor = s[d[0].toLowerCase()], g.style.fontStyle = "inherit", g.style.color = "#000";
						var _ = t.splitText(d.index);
						_.nodeValue = _.nodeValue.substring(d[0].length), t.parentNode.insertBefore(g, _);
					}
				}
			}
		}, this.remove = function() {
			for (var e = r.querySelectorAll(i + "[data-reveal-search-highlight]"), t = 0; t < e.length; t++) {
				var n = e[t], a = n.parentNode;
				a && (n.firstChild ? a.replaceChild(n.firstChild, n) : a.removeChild(n), a.normalize());
			}
			u = [];
		}, this.apply = function(e) {
			if (!(e == null || !e)) return this.remove(), this.setRegex(e), this.hiliteWords(r), u;
		};
	}
	return {
		id: "search",
		init: (t) => {
			e = t, e.registerKeyboardShortcut("CTRL + Shift + F", "Search"), r = function(e) {
				e.key === "F" && e.shiftKey && (e.ctrlKey || e.metaKey) && (e.preventDefault(), d());
			}, document.addEventListener("keydown", r, !1);
		},
		destroy: () => {
			r &&= (document.removeEventListener("keydown", r, !1), null), s &&= (s.remove(), null), t && (t.remove(), t = null, n = null);
		},
		open: l,
		close: u,
		toggle: d
	};
};
//#endregion
export { e as default };
