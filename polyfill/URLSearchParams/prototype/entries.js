import { entries } from "../../../impl/URL/prototype/entries";

// 保留原生（有 sort）的浏览器已带 entries；被整体替换为 impl 时才需要补。
// 全局名在运行时取当前安装的构造器（polyfill/URLSearchParams.js 可能已换成 impl）。
// URLSearchParams 是 WebIDL 接口，成员按 spec 可枚举，故直接赋值而不用 definePrototype
//（后者在 modern/es2015 会定义成不可枚举，与本接口不符）。
if(typeof URLSearchParams !== "undefined" && !("entries" in URLSearchParams.prototype)) {
	URLSearchParams.prototype.entries = entries;
}
