import { Iterator as native_Iterator } from "../native/Iterator";
import { setupIterarorPrototype } from "../impl/Iterator/setupIterarorPrototype";

// 修复原生功能：原生 Iterator 全局缺失或为 FF17-56 的非标准实现时，
// setupIterarorPrototype 以 impl/Iterator/Iterator 为基底接入原生迭代器体系
var Iterator = native_Iterator;
if(Iterator && Iterator.prototype['next']) {
	// FF17-56 的非标准 Iterator 把包装迭代器的 next 挂在 Iterator.prototype 上；
	// 标准的 %Iterator.prototype% 上永远没有 next，这一条特征即可识别
	Iterator = undefined;
}
if(!Iterator) {
	Iterator = setupIterarorPrototype();
	window.Iterator = Iterator;
}
export { Iterator };
