
function ES6Iterator(it, transform) {
	this.iterator = it;
	this.transform = transform;
}
ES6Iterator.prototype = Object.create(Iterator.prototype);
ES6Iterator.prototype.next = function() {
	var r = {};
	try {
		r.value = this.iterator.next();
	} catch(e) {
		r.done = true;
		r.value = undefined;
		return r;
	}
	r.done = false;
	if(this.transform) {
		r.value = this.transform(r.value);
	}
	return r;
};
export function toES6Iterator(it, transform) {
	return new ES6Iterator(it, transform);
};
