import {KaTeX} from "./katex.js";
import {MathJax2} from "./mathjax2.js";
import {MathJax3} from "./mathjax3.js";
import {MathJax4} from "./mathjax4.js";

const defaultTypesetter = MathJax2;

/*!
 * This plugin is a wrapper for the MathJax2,
 * MathJax3, MathJax4 and KaTeX typesetter plugins.
 */
const Plugin = Object.assign( defaultTypesetter(), {
	KaTeX,
	MathJax2,
	MathJax3,
	MathJax4
} );

export default Plugin;