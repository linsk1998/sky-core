// 残缺原生 URL 判定与替换（满足其一即视为残缺）：
// 1) typeof 非 function：宿主对象形态——IE10/11 的 window.URL 只有
//    createObjectURL/revokeObjectURL 且 new 抛错；iOS Safari≤9 与老桌面
//    Safari 构造器可用但 typeof 为 'object'；
// 2) 构造探测抛错或实例无 href。
// 残缺时保留静态方法并改用 impl，返回可用的构造器；原生可用时原样返回。
export function checkUrlConstructor(native_URL, impl_URL) {
	var url = null;
	if(typeof native_URL === "function") {
		try {
			url = new native_URL('http://sky.core/');
		} catch(e) {}
	}
	if(!url || !('href' in url)) {
		impl_URL.createObjectURL = native_URL.createObjectURL;
		impl_URL.revokeObjectURL = native_URL.revokeObjectURL;
		return impl_URL;
	}
	return native_URL;
}
