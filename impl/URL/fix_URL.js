import { getSearchParams } from "./getSearchParams";
import { toString } from "./toString";
import { sort } from "../../native/URLSearchParams/prototype/sort";

// 给保留的原生 URL 补齐缺失的 origin / searchParams / toJSON / toString
//（仅 modern 起步的浏览器会走到这里；'in' 探测实例沿原型链等价于查原型）
export function fix_URL(URL) {
	var url = new URL('http://localhost/');
	if(!('origin' in url)) {
		// 原生 URL 的 origin 规范上是 getter，与 impl_URL 的普通成员实现无关
		Object.defineProperty(URL.prototype, "origin", {
			enumerable: true,
			get: function() {
				return this.protocol + "//" + this.host;
			}
		});
	}
	// 命中条件（满足任一即覆盖）：
	//   ① 原生 URL 没有 searchParams getter —— Chrome ≤50、Firefox ≤37、Safari ≤10.0
	//   ② 原生 URLSearchParams 没有 sort —— 与 polyfill/URLSearchParams 同一条断言：
	//      无 sort 的原生必带其他缺陷（Chrome ≤60 构造/编码不全、Firefox ≤53、
	//      Safari 10.1 的 %2B 解码错），覆盖后 url.searchParams 与全局实现保持一致
	if(!('searchParams' in url) || !sort) {
		Object.defineProperty(URL.prototype, "searchParams", {
			enumerable: true, configurable: true,
			get: getSearchParams
		});
	}
	if(!('toJSON' in url)) {
		URL.prototype.toJSON = toString;
	}
	if(!('toString' in url) || url.toString() != url.href) {
		URL.prototype.toString = toString;
	}
}
