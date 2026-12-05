//#region plugin/math/katex.js
var e = () => {
	let e, t = null, n = {
		version: "latest",
		delimiters: [
			{
				left: "$$",
				right: "$$",
				display: !0
			},
			{
				left: "$",
				right: "$",
				display: !1
			},
			{
				left: "\\(",
				right: "\\)",
				display: !1
			},
			{
				left: "\\[",
				right: "\\]",
				display: !0
			}
		],
		ignoredTags: [
			"script",
			"noscript",
			"style",
			"textarea",
			"pre",
			"code"
		]
	}, r = (e) => {
		let t = document.createElement("link");
		t.rel = "stylesheet", t.href = e, /^https?:\/\//i.test(e) && (t.crossOrigin = "anonymous"), document.head.appendChild(t);
	}, i = (e) => new Promise((t, n) => {
		let r = document.createElement("script");
		r.type = "text/javascript", r.onload = t, r.onerror = n, /^https?:\/\//i.test(e) && (r.crossOrigin = "anonymous"), r.src = e, document.head.append(r);
	});
	async function a(e) {
		for (let t of e) await i(t);
	}
	return {
		id: "katex",
		init: function(i) {
			e = i;
			let o = e.getConfig().katex || {}, s = {
				...n,
				...o
			}, { local: c, version: l, extensions: u, ...d } = s, f = s.local || "https://cdn.jsdelivr.net/npm/katex", p = s.local ? "" : "@" + s.version, m = f + p + "/dist/katex.min.css", h = f + p + "/dist/katex.min.js", g = f + p + "/dist/contrib/mhchem.min.js", _ = f + p + "/dist/contrib/auto-render.min.js", v = [h];
			s.extensions && s.extensions.includes("mhchem") && v.push(g), v.push(_);
			let y = () => {
				renderMathInElement(i.getSlidesElement(), d), e.layout();
			};
			r(m), a(v).then(() => {
				e.isReady() ? y() : (t = y, e.on("ready", t));
			}).catch((e) => {
				console.error("Reveal.js KaTeX plugin failed to load scripts", e);
			});
		},
		destroy: function() {
			e && t && (e.off("ready", t), t = null);
		}
	};
}, t = () => {
	let e, t = null, n = {
		messageStyle: "none",
		tex2jax: {
			inlineMath: [["$", "$"], ["\\(", "\\)"]],
			skipTags: [
				"script",
				"noscript",
				"style",
				"textarea",
				"pre",
				"code"
			]
		},
		skipStartupTypeset: !0
	};
	function r(e, t) {
		let n = document.querySelector("head"), r = document.createElement("script");
		r.type = "text/javascript", r.src = e;
		let i = () => {
			typeof t == "function" && (t.call(), t = null);
		};
		r.onload = i, r.onerror = () => {
			console.error("Reveal.js MathJax2 plugin failed to load script:", e);
		}, r.onreadystatechange = () => {
			r.readyState === "loaded" && i();
		}, n.appendChild(r);
	}
	return {
		id: "mathjax2",
		init: function(i) {
			e = i;
			let a = e.getConfig().mathjax2 || e.getConfig().math || {}, o = {
				...n,
				...a
			}, s = o.mathjax || "https://cdn.jsdelivr.net/npm/mathjax@2/MathJax.js", c = o.config || "TeX-AMS_HTML-full", l = s + "?config=" + encodeURIComponent(c);
			o.tex2jax = {
				...n.tex2jax,
				...a.tex2jax
			}, o.mathjax = o.config = null, r(l, function() {
				MathJax.Hub.Config(o), MathJax.Hub.Queue([
					"Typeset",
					MathJax.Hub,
					e.getRevealElement()
				]), MathJax.Hub.Queue(e.layout), t = function(e) {
					MathJax.Hub.Queue([
						"Typeset",
						MathJax.Hub,
						e.currentSlide
					]);
				}, e.on("slidechanged", t);
			});
		},
		destroy: function() {
			e && t && (e.off("slidechanged", t), t = null);
		}
	};
}, n = Object.assign(t(), {
	KaTeX: e,
	MathJax2: t,
	MathJax3: () => {
		let e, t = null, n = {
			tex: { inlineMath: [["$", "$"], ["\\(", "\\)"]] },
			options: { skipHtmlTags: [
				"script",
				"noscript",
				"style",
				"textarea",
				"pre",
				"code"
			] },
			startup: { ready: () => {
				MathJax.startup.defaultReady(), MathJax.startup.promise.then(() => {
					e.layout();
				});
			} }
		};
		function r(e, t) {
			let n = document.createElement("script");
			n.type = "text/javascript", n.id = "MathJax-script", n.src = e, n.async = !0, n.onload = () => {
				typeof t == "function" && (t.call(), t = null);
			}, n.onerror = () => {
				console.error("Reveal.js MathJax3 plugin failed to load script:", e);
			}, document.head.appendChild(n);
		}
		return {
			id: "mathjax3",
			init: function(i) {
				e = i;
				let a = e.getConfig().mathjax3 || {}, o = {
					...n,
					...a
				};
				o.tex = {
					...n.tex,
					...a.tex
				}, o.options = {
					...n.options,
					...a.options
				}, o.startup = {
					...n.startup,
					...a.startup
				};
				let s = o.mathjax || "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
				o.mathjax = null, window.MathJax = o, r(s, function() {
					t = function(e) {
						typeof MathJax.typesetPromise == "function" && e?.currentSlide ? MathJax.typesetPromise([e.currentSlide]) : MathJax.typeset();
					}, e.addEventListener("slidechanged", t);
				});
			},
			destroy: function() {
				e && t && (e.removeEventListener("slidechanged", t), t = null);
			}
		};
	},
	MathJax4: () => {
		let e, t = null, n = {
			tex: { inlineMath: [["$", "$"], ["\\(", "\\)"]] },
			options: { skipHtmlTags: [
				"script",
				"noscript",
				"style",
				"textarea",
				"pre",
				"code"
			] },
			startup: { ready: () => {
				MathJax.startup.defaultReady(), MathJax.startup.promise.then(() => {
					e.layout();
				});
			} }
		};
		function r(e, t) {
			let n = document.createElement("script");
			n.type = "text/javascript", n.id = "MathJax-script", n.src = e, n.async = !0, n.onload = () => {
				typeof t == "function" && (t.call(), t = null);
			}, n.onerror = () => {
				console.error("Reveal.js MathJax4 plugin failed to load script:", e);
			}, document.head.appendChild(n);
		}
		return {
			id: "mathjax4",
			init: function(i) {
				e = i;
				let a = e.getConfig().mathjax4 || {}, o = {
					...n,
					...a
				};
				o.tex = {
					...n.tex,
					...a.tex
				}, o.options = {
					...n.options,
					...a.options
				}, o.startup = {
					...n.startup,
					...a.startup
				};
				let s = o.mathjax || "https://cdn.jsdelivr.net/npm/mathjax@4/tex-mml-chtml.js";
				o.mathjax = null, window.MathJax = o, r(s, function() {
					MathJax.startup.promise.then(() => {
						t = function(e) {
							typeof MathJax.typesetPromise == "function" && e?.currentSlide ? MathJax.typesetPromise([e.currentSlide]) : MathJax.typeset();
						}, e.addEventListener("slidechanged", t);
					});
				});
			},
			destroy: function() {
				e && t && (e.removeEventListener("slidechanged", t), t = null);
			}
		};
	}
});
//#endregion
export { n as default };
