import iterator from "sky-core/pure/Symbol/iterator";
import { Map } from "../../native/Map";
import { Set } from "../../native/Set";
import { Iterator } from "./Iterator";

// 把 value 的迭代器原型挂到 Iterator.prototype 下。
// 只认标准迭代入口（@@iterator 变体），没有的环境（旧协议/无入口）自然跳过。
// Object.setPrototypeOf 裸写：无原生的环境由注入/dist 顺序装 polyfill 兜底（FF27-30 走 __proto__ 实现）
function fixIteratorPrototype(value) {
	var fn = value[iterator];
	if(fn) {
		var it = fn.call(value);
		if(it) {
			var p1 = Object.getPrototypeOf(it);
			if(p1) {
				Object.setPrototypeOf(p1, Iterator.prototype);
			}
		}
	}
}

// 把 Iterator.prototype 安装进原生迭代器体系：
// 数组迭代器两层上溯到共享原型（非 Object.prototype）→ 必是 share，直接作为 Iterator.prototype；
// 否则数组是 1级游离（Chrome38-44 等）→ 把 Map/Set 的迭代器原型也挂进来。
// 字符串在两个分支里都单独处理一次（FF27-40 数组已共享而字符串还游离）
export function setupIterarorPrototype() {
	var arr = [];
	var fn = arr[iterator];
	if(fn) {
		var it = fn.call(arr);
		if(it) {
			var p1 = Object.getPrototypeOf(it);
			var p2 = p1 && Object.getPrototypeOf(p1);
			if(p2 && p2 !== Object.prototype) {
				Iterator.prototype = p2;
				// 共享原型上的 @@iterator 缺失（无 Symbol 的环境如 FF27-35）
				// 或不合规（旧实现的 call 不返回 this）时，覆盖为标准实现
				var test = {};
				var method = p2[iterator];
				if(typeof method !== 'function' || method.call(test) !== test) {
					p2[iterator] = function() {
						return this;
					};
				}
			} else {
				Object.setPrototypeOf(p1, Iterator.prototype);
				fixIteratorPrototype(new Map());
				fixIteratorPrototype(new Set());
			}
			fixIteratorPrototype("");
		}
	}
	return Iterator;
}
