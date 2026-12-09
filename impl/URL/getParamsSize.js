// size getter，用于没有 size 的原生 URLSearchParams（Chrome 113 / Firefox 112 / Safari 17 才加）。
// 有 sort 的原生都实现了 forEach，用它计数
export function getParamsSize() {
	var size = 0;
	this.forEach(function() {
		size++;
	});
	return size;
}
