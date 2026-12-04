export function getSearchParams() {
	var searchParams = new URLSearchParams(this.search.replace(/^\?/, ""));
	// 缓存到实例上，保证多次访问 url.searchParams 得到同一对象
	Object.defineProperty(this, "searchParams", {
		enumerable: true,
		value: searchParams
	});
	return searchParams;
}
