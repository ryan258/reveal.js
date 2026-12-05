//#endregion
//#region plugin/search/index.ts
var e = () => {
	let e, t, n, r, i = null, a, o, s, c;
	function l() {
		t = document.createElement("div"), t.classList.add("searchbox"), t.style.position = "absolute", t.style.top = "10px", t.style.right = "10px", t.style.zIndex = 10, t.innerHTML = "<input type=\"search\" class=\"searchinput\" placeholder=\"Search...\" aria-label=\"Search slides\" style=\"vertical-align: top;\"/>", n = t.querySelector(".searchinput"), n.style.width = "240px", n.style.fontSize = "14px", n.style.padding = "4px 6px", n.style.color = "#000", n.style.background = "#fff", n.style.borderRadius = "2px", n.style.border = "0", n.style.outline = "0", n.style.boxShadow = "0 2px 18px rgba(0, 0, 0, 0.2)", n.style["-webkit-appearance"] = "none", e.getRevealElement().appendChild(t), n.addEventListener("keyup", function(e) {
			switch (e.keyCode) {
				case 13:
					e.preventDefault(), p(), s = !1;
					break;
				case 27:
					e.preventDefault(), d();
					break;
				default: s = !0;
			}
		}, !1), d();
	}
	function u() {
		t || l(), i = document.activeElement instanceof HTMLElement ? document.activeElement : null, t.style.display = "inline", n.focus(), n.select();
	}
	function d() {
		t || l(), t.style.display = "none", c && c.remove(), i && i.isConnected && (i.focus(), i = null);
	}
	function f() {
		t || l(), t.style.display === "inline" ? d() : u();
	}
	function p() {
		if (s) {
			var t = n.value;
			t === "" ? (c && c.remove(), a = null) : (c ||= new m(e.getSlidesElement()), a = c.apply(t), o = 0);
		}
		a && (a.length && a.length <= o && (o = 0), a.length > o && (e.slide(a[o].h, a[o].v), o++));
	}
	function m(t, n) {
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
				typeof e.key == "string" && e.key.toLowerCase() === "f" && e.shiftKey && (e.ctrlKey || e.metaKey) && (e.preventDefault(), f());
			}, document.addEventListener("keydown", r, !1);
		},
		destroy: () => {
			r &&= (document.removeEventListener("keydown", r, !1), null), c &&= (c.remove(), null), t && (t.remove(), t = null, n = null);
		},
		open: u,
		close: d,
		toggle: f
	};
};
//#endregion
export { e as default };
