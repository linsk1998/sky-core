import { URLSearchParams } from "../native/URLSearchParams";
import { URLSearchParams as impl_URLSearchParams } from "../impl/URL/URLSearchParams";
import { sort } from "../native/URLSearchParams/prototype/sort";
import { getParamsSize } from "../impl/URL/getParamsSize";
import { fixParamsDelete } from "../impl/URL/fixParamsDelete";

// 原生没有 sort 就整体换 impl。sort 是最后补齐的核心 API
// （Chrome 61 / Firefox 54 / Safari 11 才加），无 sort 的版本必带其他缺陷：
//   Chrome 49~60：不支持对象构造、51 前无 URL.searchParams、51 的 !'()~ 编码不全
//   Firefox 29~53：29/31 控制字符编码 bug、45/48 不剥 ? 前缀、53 前无对象构造
//   Safari 10.1：%2B 解码为空格
if(!URLSearchParams || !sort) {
	window.URLSearchParams = impl_URLSearchParams;
} else {
	var prototype = URLSearchParams.prototype;
	// size 是 Chrome 113 / Firefox 112 / Safari 17 才加的 getter，用 forEach 计数补齐。
	// es2015 层保留原生的浏览器有的已带 size，要先判断（modern 层的不用，见 polyfill-modern）
	if(!("size" in prototype)) {
		Object.defineProperty(prototype, "size", {
			enumerable: true, configurable: true,
			get: getParamsSize
		});
	}
	// delete(name, value) 按值删除是 Chrome 117 / Firefox 115 才加的（Safari 11 已支持）；
	// 旧版原生 delete 会忽略第二参（删掉同名全部），探测到不支持则包装补齐
	var sample = new URLSearchParams("a=1&a=2"), nativeDelete = prototype.delete;
	sample.delete("a", "1");
	if(sample.getAll("a").length !== 1 || sample.get("a") !== "2") {
		prototype.delete = fixParamsDelete(nativeDelete);
	}
}
