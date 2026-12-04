import { URL } from "../native/URL";
import { getSearchParams } from "../impl/URL/getSearchParams";
import { toString } from "../impl/URL/toString";
// es2015 层必有原生 URL 构造器（无 IE / 旧 webkitURL 宿主对象形态），也必有
// origin（Chrome32+ / FF26+ / Safari10+ / Edge12+，均早于各自支持 module 的版本）；
// 仅可能缺 searchParams（Edge12-16）与 toJSON（Chrome<71 等）
if(!('searchParams' in URL.prototype)) {
	Object.defineProperty(URL.prototype, "searchParams", {
		enumerable: true, configurable: true,
		get: getSearchParams
	});
}
if(!('toJSON' in URL.prototype)) {
	URL.prototype.toJSON = toString;
}
