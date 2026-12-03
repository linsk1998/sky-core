import iterator from "sky-core/pure/Symbol/iterator";

// JS 创建的 Iterator 构造器：没有原生迭代器体系可挂接时的基底
// prototype 上只放 @@iterator（返回 this），next 等迭代方法后续追加
// Iterator 是抽象基类：直接调用和 new 都抛 TypeError（无法识别 new.target，
// 用两条 this 检查模拟规范——this 不是实例→直接调用；this 的原型就是
// Iterator.prototype→直接 new。子类 super() 时 this 的原型是子类.prototype，放行）
var Iterator = function Iterator() {
	if(!(this instanceof Iterator)) {
		throw new TypeError("Constructor Iterator requires 'new'");
	}
	if(Object.getPrototypeOf(this) === Iterator.prototype) {
		throw new TypeError('Abstract class Iterator not directly constructable');
	}
};
Iterator.prototype[iterator] = function() {
	return this;
};
Iterator.prototype.constructor = Iterator;
export { Iterator };
