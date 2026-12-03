import { Iterator } from "../impl/Iterator/Iterator";

// legacy（Firefox<10 Chrome<30 Safari<7 Opera<17）没有任何原生迭代器入口
// （实测 Chrome4-37、Presto、FF<17 均无标准 @@ 键），setupIterarorPrototype
// 无可挂接，直接暴露 impl 的 Iterator
window.Iterator = Iterator;
export { Iterator };
