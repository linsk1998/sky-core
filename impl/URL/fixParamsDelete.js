// 传入旧 del 函数，返回补齐按值删除的新函数。
// delete(name, value) 的第二参是 Chrome 117 / Firefox 115 才加的（Safari 11 已支持），
// 旧版原生会忽略它（删掉同名全部）。不传 value 时直接走旧函数；
// 传入时收集同名中要保留的项，用旧函数删光同名后再补回
export function fixParamsDelete(del) {
	return function(key) {
		if(arguments.length < 2) return del.apply(this, arguments);
		key = String(key);
		var value = String(arguments[1]), keep = [];
		this.forEach(function(v, k) {
			if(k === key && v !== value) keep.push([k, v]);
		});
		del.call(this, key);
		for(var i = 0; i < keep.length; i++) this.append(keep[i][0], keep[i][1]);
	};
}
