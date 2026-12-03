import { Iterator } from "../impl/Iterator/Iterator";

// compat（IE6-8）没有任何原生迭代器入口，setupIterarorPrototype 无可挂接，
// 直接暴露 impl 的 Iterator
window.Iterator = Iterator;
export { Iterator };
