import iterator from "sky-core/pure/Symbol/iterator";

// 保留原生的浏览器已带 @@iterator；被替换为 impl 时补上迭代入口。
// entries 由 entries.js 注入（conditional 中排在它之前），这里不重复挂载。
if(typeof URLSearchParams !== "undefined") {
	var prototype = URLSearchParams.prototype;
	if(!prototype[iterator]) prototype[iterator] = prototype.entries;
}
