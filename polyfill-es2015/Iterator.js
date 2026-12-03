import { Iterator as native_Iterator } from "../native/Iterator";
import { setupIterarorPrototype } from "../impl/Iterator/setupIterarorPrototype$since17";

// es2015 tier 无 FF17-56 的非标准全局 Iterator（FF57 已移除），无需识别，
// 仅区分原生（Chrome122+/FF131+/Safari18+）与缺失
var Iterator = native_Iterator;
if(!Iterator) {
	Iterator = setupIterarorPrototype();
	window.Iterator = Iterator;
}
export { Iterator };
