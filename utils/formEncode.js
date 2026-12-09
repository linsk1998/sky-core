// application/x-www-form-urlencoded 编码：空格 -> '+'，'+' -> '%2B'，
// 保留 alnum 与 '*-.'，其余（含 !'()~）按 UTF-8 百分号编码
export function formEncode(str) {
	return encodeURIComponent(str).replace(/%20/g, "+").replace(/[!'()~]/g, function(c) {
		return "%" + c.charCodeAt(0).toString(16).toUpperCase();
	});
}
