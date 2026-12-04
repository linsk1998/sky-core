// URL 的 toString 与 toJSON 语义相同（返回 href），impl 原型与各 tier 的原生补丁共用
export function toString() {
	return this.href;
}
