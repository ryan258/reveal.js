//#region plugin/zoom/plugin.js
var e = () => {
	let e = null, n = null;
	return {
		id: "zoom",
		init: function(r) {
			e = r.getRevealElement(), t.bind(), n = function(e) {
				var n = /Linux/.test(window.navigator.platform) ? "ctrl" : "alt", i = (r.getConfig().zoomKey ? r.getConfig().zoomKey : n) + "Key", a = r.getConfig().zoomLevel ? r.getConfig().zoomLevel : 2;
				e[i] && !r.isOverview() && (e.preventDefault(), t.to({
					x: e.clientX,
					y: e.clientY,
					scale: a,
					pan: !1
				}));
			}, e.addEventListener("mousedown", n);
		},
		destroy: () => {
			e && n && (e.removeEventListener("mousedown", n), n = null, e = null), t.reset(), t.unbind();
		}
	};
}, t = (function() {
	var e = 1, n = 0, r = 0, i = -1, a = -1, o = !1, s = "", c = 0;
	function l(n) {
		e !== 1 && (n.key === "Escape" || n.keyCode === 27) && t.out();
	}
	function u(t) {
		e !== 1 && (n = t.clientX, r = t.clientY);
	}
	function d() {
		c++ === 0 && typeof document < "u" && document.body && (o = "transform" in document.body.style, o && (s = document.body.style.transition, document.body.style.transition = "transform 0.8s ease"), document.addEventListener("keyup", l), document.addEventListener("mousemove", u));
	}
	function f() {
		c > 0 && --c === 0 && typeof document < "u" && (document.removeEventListener("keyup", l), document.removeEventListener("mousemove", u), document.body && o && (document.body.style.transition = s));
	}
	function p(t, n) {
		var r = h();
		if (t.width = t.width || 1, t.height = t.height || 1, t.x -= (window.innerWidth - t.width * n) / 2, t.y -= (window.innerHeight - t.height * n) / 2, o) {
			if (n === 1) document.body.style.transform = "", document.body.style.transformOrigin = "";
			else {
				var i = r.x + "px " + r.y + "px", a = "translate(" + -t.x + "px," + -t.y + "px) scale(" + n + ")";
				document.body.style.transformOrigin = i, document.body.style.transform = a;
			}
		} else n === 1 ? (document.body.style.position = "", document.body.style.left = "", document.body.style.top = "", document.body.style.width = "", document.body.style.height = "", document.body.style.zoom = "") : (document.body.style.position = "relative", document.body.style.left = -(r.x + t.x) / n + "px", document.body.style.top = -(r.y + t.y) / n + "px", document.body.style.width = n * 100 + "%", document.body.style.height = n * 100 + "%", document.body.style.zoom = n);
		e = n, document.documentElement.classList && (e === 1 ? document.documentElement.classList.remove("zoomed") : document.documentElement.classList.add("zoomed"));
	}
	function m() {
		var t = .12, i = window.innerWidth * t, a = window.innerHeight * t, o = h();
		r < a ? window.scroll(o.x, o.y - (1 - r / a) * (14 / e)) : r > window.innerHeight - a && window.scroll(o.x, o.y + (1 - (window.innerHeight - r) / a) * (14 / e)), n < i ? window.scroll(o.x - (1 - n / i) * (14 / e), o.y) : n > window.innerWidth - i && window.scroll(o.x + (1 - (window.innerWidth - n) / i) * (14 / e), o.y);
	}
	function h() {
		return {
			x: window.scrollX === void 0 ? window.pageXOffset : window.scrollX,
			y: window.scrollY === void 0 ? window.pageYOffset : window.scrollY
		};
	}
	return {
		to: function(n) {
			if (e !== 1) t.out();
			else {
				if (n = Object.assign({}, n), n.x = n.x || 0, n.y = n.y || 0, n.element) {
					var r = 20, o = n.element.getBoundingClientRect();
					n.x = o.left - r, n.y = o.top - r, n.width = o.width + r * 2, n.height = o.height + r * 2;
				}
				n.width !== void 0 && n.height !== void 0 && (n.scale = Math.max(Math.min(window.innerWidth / n.width, window.innerHeight / n.height), 1)), n.scale > 1 && (n.x *= n.scale, n.y *= n.scale, p(n, n.scale), n.pan !== !1 && (i = setTimeout(function() {
					a = setInterval(m, 1e3 / 60);
				}, 800)));
			}
		},
		out: function() {
			clearTimeout(i), clearInterval(a), p({
				x: 0,
				y: 0
			}, 1), e = 1;
		},
		magnify: function(e) {
			this.to(e);
		},
		reset: function() {
			this.out();
		},
		bind: d,
		unbind: f,
		zoomLevel: function() {
			return e;
		}
	};
})(), n = e;
//#endregion
export { n as default };
