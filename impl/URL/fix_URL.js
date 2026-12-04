import { getSearchParams } from "./getSearchParams";
import { toString } from "./toString";

// 给保留的原生 URL 补齐缺失的 origin / searchParams / toJSON / toString
//（仅 modern 起步的浏览器会走到这里；'in' 探测实例沿原型链等价于查原型）
export function fix_URL(native_URL) {
	var url = new native_URL('http://sky.core/');
	if(!('origin' in url)) {
		// 原生 URL 的 origin 规范上是 getter，与 impl_URL 的普通成员实现无关
		Object.defineProperty(native_URL.prototype, "origin", {
			enumerable: true,
			get: function() {
				return this.protocol + "//" + this.host;
			}
		});
	}
	if(!('searchParams' in url)) {
		Object.defineProperty(native_URL.prototype, "searchParams", {
			enumerable: true, configurable: true,
			get: getSearchParams
		});
	}
	if(!('toJSON' in url)) {
		native_URL.prototype.toJSON = toString;
	}
	if(!('toString' in url) || url.toString() != url.href) {
		native_URL.prototype.toString = toString;
	}
}
