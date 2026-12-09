import { URLSearchParams } from "../../URLSearchParams";

// 原生 URLSearchParams#sort 的引用（缺原生 URLSearchParams 时为 undefined）。
// 多个 polyfill 条件共用这一处断言，避免各处重复访问实例属性。
export var sort = URLSearchParams && URLSearchParams.prototype.sort;
