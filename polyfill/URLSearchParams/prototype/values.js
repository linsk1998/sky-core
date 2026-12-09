import { values } from "../../../impl/URL/prototype/values";

// 保留原生的浏览器已带 values；被替换为 impl 时才需要补（成员按 spec 可枚举，直接赋值）。
if(typeof URLSearchParams !== "undefined" && !("values" in URLSearchParams.prototype)) {
	URLSearchParams.prototype.values = values;
}
