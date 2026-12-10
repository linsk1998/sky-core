import { URLSearchParams } from "../native/URLSearchParams";
import { URLSearchParams as impl_URLSearchParams } from "../impl/URL/URLSearchParams";
import { sort } from "../native/URLSearchParams/prototype/sort";
import { getParamsSize } from "../impl/URL/getParamsSize";
import { fixParamsDelete } from "../impl/URL/fixParamsDelete";

// 原生没有 sort 就整体换 impl。sort 是最后补齐的核心 API
// （Chrome 61 / Firefox 54 / Safari 11 才加），无 sort 的版本必带其他缺陷：
//   Chrome 49~60：不支持对象构造、51 前无 URL.searchParams、51 的 !'()~ 编码不全
//   Firefox 29~53：29/31 控制字符编码 bug、45/48 不剥 ? 前缀、53 前无对象构造
// compat / legacy 没有原生 URLSearchParams，也回落到这里，恒走替换分支
if(!URLSearchParams || !sort) {
	window.URLSearchParams = impl_URLSearchParams;
} else {
	var prototype = URLSearchParams.prototype;
	// 保留原生的只有 modern 层里已有 sort 的版本（Firefox 54~59），
	// 都没有 size（Chrome 113 / Firefox 112 / Safari 17 才加），不必判断，直接补
	Object.defineProperty(prototype, "size", {
		enumerable: true, configurable: true,
		get: getParamsSize
	});
	// delete(name, value) 按值删除是 Chrome 117 / Firefox 115 / Safari 17 才加的，
	// modern 层保留原生的版本都不支持（旧版原生会忽略第二参，删掉同名全部），直接包装补齐
	prototype.delete = fixParamsDelete(prototype.delete);
}
