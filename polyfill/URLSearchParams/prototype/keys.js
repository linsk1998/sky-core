import { keys } from "../../../impl/URL/prototype/keys";

// 保留原生的浏览器已带 keys；被替换为 impl 时才需要补（成员按 spec 可枚举，直接赋值）。
if(typeof URLSearchParams !== "undefined" && !("keys" in URLSearchParams.prototype)) {
	URLSearchParams.prototype.keys = keys;
}
