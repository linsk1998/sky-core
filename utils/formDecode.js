// application/x-www-form-urlencoded 解码：'+' 视为空格，百分号序列按 UTF-8 解码
// 残缺的百分号序列（如末尾孤立的 "%" 或非法 UTF-8）原样保留，不抛错
export function formDecode(str) {
	if(!str) return str;
	str = str.replace(/\+/g, " ");
	try {
		return decodeURIComponent(str);
	} catch(e) {
		return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, function(seq) {
			try {
				return decodeURIComponent(seq);
			} catch(e) {
				return seq;
			}
		});
	}
}
