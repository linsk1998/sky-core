import { Symbol } from "../../../native/Symbol";
import { definePrototype } from "sky-core/utils/definePrototype";
import { entries } from "../../../impl/Array/prototype/entries";

// 无原生 Symbol 的环境里部分浏览器（如 WebKitMini 8.0）自带返回坏迭代器
// （原型链上没有 next）的 Array#entries，definePrototype 会保留它，故直接覆盖
if(Symbol) {
	definePrototype(Array, 'entries', entries);
} else {
	Array.prototype.entries = entries;
}
