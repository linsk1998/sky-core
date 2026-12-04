import { toString } from "./toString";

var pattern = /^(\w+:)(?:\/\/(?:([^@:/]+)(?:\:([^@:/]+))?@)?([^:/]*)(?:\:([^/]+))?)?(\/[^?#]*)?(\?[^#]*)?(\#.*)?$/;

export function URL(relativePath) {
	if(typeof relativePath !== "string") relativePath = String(relativePath);
	var base = arguments[1];
	if(base !== undefined && (typeof base !== "object" || !base.href)) {
		base = new URL(base);
	}
	var arr, path, i;
	if(arr = relativePath.match(pattern)) {
		this.protocol = arr[1];
		this.username = arr[2] || '';
		this.password = arr[3] || '';
		this.hostname = arr[4] || '';
		this.port = arr[5] || '';
		this.pathname = arr[6] || '';
		this.search = arr[7] || '';
		this.hash = arr[8] || '';
	} else if(base) {
		this.protocol = base.protocol;
		this.username = base.username || '';
		this.password = base.password || '';
		this.pathname = base.pathname;
		this.hostname = base.hostname;
		this.port = base.port;
		if(relativePath.charAt(0) === "#") {
			this.search = base.search;
			this.hash = relativePath;
		} else if(relativePath.charAt(0) === "?") {
			i = relativePath.indexOf("#");
			this.search = i < 0 ? relativePath : relativePath.substring(0, i);
			this.hash = i < 0 ? "" : relativePath.substring(i);
		} else {
			if(relativePath.charAt(0) === "/") {
				path = relativePath;
			} else if(relativePath.substring(0, 3) === "../") {
				path = base.pathname.replace(/\/[^\/]*$/, "/") + relativePath;
				while(/[^\/]+\/\.\.\//.test(path)) {
					path = path.replace(/[^\/]+\/\.\.\//, "");
				}
				path = path.replace(/^(\/\.\.)+/, "");
			} else {
				path = base.pathname.replace(/[^\/]*$/, "") + relativePath.replace(/^\.\//, "");
			}
			this.pathname = path;
			this.search = "";
			this.hash = "";
		}
	} else {
		throw new TypeError("Invalid URL");
	}
	// URL 不可变：派生属性一次性计算并作为普通成员赋值，不提供 getter/setter
	this.host = this.port ? this.hostname + ":" + this.port : this.hostname;
	this.origin = this.protocol + "//" + this.host;
	var user = this.username;
	if(user) {
		if(this.password) {
			user += ":" + this.password;
		}
		user += "@";
	}
	this.href = this.protocol + "//" + user + this.host + this.pathname + this.search + this.hash;
	this.searchParams = new URLSearchParams(this.search.replace(/^\?/, ""));
}

URL.prototype.toString = URL.prototype.toJSON = toString;
