import { URL as impl_URL } from "./URL";

// 残缺原生 URL 判定与替换（满足其一即视为残缺）：
// 1) typeof 非 function：宿主对象形态——IE10/11 的 window.URL 只有
//    createObjectURL/revokeObjectURL 且 new 抛错；iOS Safari≤9 与老桌面
//    Safari 构造器可用但 typeof 为 'object'；
// 2) 构造探测抛错；
// 3) 对查询串做 NFC 归一化（Safari 10.0/10.1）：'e\u0301' 会被归一成 'é'，
//    search 变成 '?%C3%A9' 而非规范序列化结果 '?e%CC%81'。
//    归一化发生在构造阶段，原型补丁无法修复，只能整体替换为 impl。
// 残缺时保留静态方法并改用 impl，返回可用的构造器；原生可用时原样返回。
export function checkUrlConstructor(URL) {
	var url = null;
	if(typeof URL === "function") {
		try {
			url = new URL('http://localhost/?e\u0301');
		} catch(e) {}
	}
	if(!url || url.search !== '?e%CC%81') {
		impl_URL.createObjectURL = URL.createObjectURL;
		impl_URL.revokeObjectURL = URL.revokeObjectURL;
		return impl_URL;
	}
	return URL;
}
