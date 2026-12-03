import iterator from "sky-core/pure/Symbol/iterator";
import { Iterator } from "./Iterator";

// es2015（Chrome63+/Safari10.1+/FF67+）的数组迭代器全部挂在共享原型上
// （三引擎分别在 Chrome45/FF45/Safari9.1 完成 share 化），无 1级游离、无旧协议，
// setup 只需把 Iterator.prototype 指向共享原型，无需挂接与 @@iterator 校验
export function setupIterarorPrototype() {
	var it = [][iterator]();
	var p1 = Object.getPrototypeOf(it);
	Iterator.prototype = Object.getPrototypeOf(p1);
	return Iterator;
}
