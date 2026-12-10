const polyfill = require("rollup-plugin-polyfill-inject");
const { babel } = require("@rollup/plugin-babel");
const babelRuntimeVersion = require("@babel/runtime/package.json").version;
module.exports = [
	polyfill({
		polluting: {
			/* Chrome70+ Firefox63+ Safari12+*/
			"Symbol": "sky-core/polyfill/Symbol",
			/* Chrome71+ Firefox69+ Safari12.1+ */
			"queueMicrotask": "sky-core/polyfill/queueMicrotask",
			// ES2019
			/* Chrome73+ Firefox63+ Safari12.1+ */
			"Object.fromEntries": "sky-core/polyfill/Object/fromEntries",
			/* ES2020 */
			/* Chrome71+ Firefox65+ Safari12.1+*/
			'globalThis': "sky-core/polyfill/globalThis",
			// ES2021
			/* Chrome76+ Firefox71+ Safari13+*/
			'Promise.allSettled': "sky-core/polyfill/Promise/allSettled",
			/* Chrome85+ Firefox79+ Safari14+*/
			'Promise.any': "sky-core/polyfill/Promise/any",
			'AggregateError': "sky-core/polyfill/AggregateError",
			/* Chrome93+ Firefox92+ Safari15.4+*/
			"Object.hasOwn": "sky-core/polyfill/Object/hasOwn",
			/* Chrome98+ Firefox94+ Safari15.4+*/
			"structuredClone": "sky-core/polyfill/structuredClone",
			// ES2023
			/* Chrome109+ Safari16.4+ */
			"WeakMap": "sky-core/polyfill/WeakMap",
			"WeakSet": "sky-core/polyfill/WeakSet",
			// ES2024
			/* Chrome117+ Firefox119+ Safari17.4+ */
			"Object.groupBy": "sky-core/polyfill/Object/groupBy",
			"Map.groupBy": "sky-core/polyfill/Map/groupBy",
			/* Chrome119+ Firefox121+ Safari17.4+ */
			"Promise.withResolvers": "sky-core/polyfill/Promise/withResolvers",
			// ES2025
			/* Chrome122+ Firefox127+ Safari17+ */
			".union": "sky-core/polyfill/Set/prototype/union",
			".intersection": "sky-core/polyfill/Set/prototype/intersection",
			".difference": "sky-core/polyfill/Set/prototype/difference",
			".symmetricDifference": "sky-core/polyfill/Set/prototype/symmetricDifference",
			".isSubsetOf": "sky-core/polyfill/Set/prototype/isSubsetOf",
			".isSupersetOf": "sky-core/polyfill/Set/prototype/isSupersetOf",
			".isDisjointFrom": "sky-core/polyfill/Set/prototype/isDisjointFrom",
			"Array.fromAsync": "sky-core/polyfill/Array/fromAsync",
			/* Chrome122+ Firefox131+ Safari18+ */
			"Iterator": "sky-core/polyfill/Iterator",
			/* Chrome128+ Firefox134+ Safari18.2+ */
			"Promise.try": "sky-core/polyfill/Promise/try",
			// ES2026
			/* Chrome134+ Firefox138+ Safari18.4+ */
			"Error.isError": "sky-core/polyfill/Error/isError",

			// 以下条目自第二个 polyfill({modules:...}) 死块迁入（modules 选项无效，从未生效）
			// breaking change
			'.toFixed': "sky-core/polyfill/Number/prototype/toFixed",
			".toJSON": [
				"sky-core/polyfill/Date/prototype/toJSON"
			],
			'.at': [
				/* Chrome92+ Firefox90+ Safari15.4+*/
				"sky-core/polyfill/String/prototype/at",
				/* Chrome92+ Firefox90+ Safari15.4+*/
				"sky-core/polyfill/Array/prototype/at",
			],
			'.includes': [
				/* Edge12+ Chrome41 Firefox40+ Safari9+ */
				"sky-core/polyfill/String/prototype/includes",
				/* Chrome47 Firefox43+ Safari9+ Edge14+ */
				"sky-core/polyfill/Array/prototype/includes",
			],
			//DOM
			'document.contains': "sky-core/polyfill/document/contains",
			".contains": "sky-core/polyfill/Element/prototype/contains",
			".children": "sky-core/polyfill/Element/prototype/children",
			".innerText": "sky-core/polyfill/Element/prototype/innerText",
			// URL：es2015 层浏览器有原生 URL 但可能缺 searchParams/toJSON 等
			"URL": "sky-core/polyfill/URL",
			// URLSearchParams：原生有 sort 但缺 size（Chrome 113 / Firefox 112 / Safari 17 才加）；
			// 迭代接口供无 sort 被整体替换的版本（Safari 10.1 / Edge 16）使用，保留原生时自动 no-op
			"URLSearchParams": [
				"sky-core/polyfill/URLSearchParams",
				"sky-core/polyfill/URLSearchParams/prototype/entries",
				"sky-core/polyfill/URLSearchParams/prototype/keys",
				"sky-core/polyfill/URLSearchParams/prototype/values",
				"sky-core/polyfill/URLSearchParams/prototype/@@iterator"
			],
			// toLocaleFormat 这个只有火狐支持，非标准
			".toLocaleFormat": "sky-core/polyfill/Date/prototype/toLocaleFormat",
			//toISOString的兼容性还过的去，可以不要
			".toISOString": "sky-core/polyfill/Date/prototype/toISOString",
			//部分版本chrome，toLocaleString只支持英文，这里给替换成了一个全球可读性都比较好的格式
			".toLocaleDateString": "sky-core/polyfill/Date/prototype/toLocaleDateString",
			".toLocaleString": "sky-core/polyfill/Date/prototype/toLocaleString",
			".toLocaleTimeString": "sky-core/polyfill/Date/prototype/toLocaleTimeString",
			/* IE9+ Firefox3+ Safari4+ Opera11.5+ */
			".reduce": "sky-core/polyfill/Array/prototype/reduce",
			".reduceRight": "sky-core/polyfill/Array/prototype/reduceRight",
			/* IE10+ Firefox3.5+ Safari5+ Opera11.5+ */
			".trim": "sky-core/polyfill/String/prototype/trim",
			/* IE11+ Firefox4+ Chrome7+ Safari5.1+ Opera12.1+ */
			".bind": "sky-core/polyfill/Function/prototype/bind",
			/* Edge15+ Chrome38+ Firefox28+ Safari8+ */
			".entries": "sky-core/polyfill/Array/prototype/entries",
			".keys": "sky-core/polyfill/Array/prototype/keys",
			/* Edge15+ Chrome41 Firefox17+ Safari9+ */
			".startsWith": "sky-core/polyfill/String/prototype/startsWith",
			".endsWith": "sky-core/polyfill/String/prototype/endsWith",
			/* Edge12+ Chrome41 Firefox24+ Safari9+ */
			".repeat": "sky-core/polyfill/String/prototype/repeat",
			/* Edge12+ Chrome41 Firefox34+ Safari9+ */
			".codePointAt": "sky-core/polyfill/String/prototype/codePointAt",
			/* Edge12+ Chrome45 Firefox25+ Safari7.1+ */
			".find": "sky-core/polyfill/Array/prototype/find",
			".findIndex": "sky-core/polyfill/Array/prototype/findIndex",
			/* Edge12+ Chrome45 Firefox32+ Safari9+ */
			".fill": "sky-core/polyfill/Array/prototype/fill",
			/* Edge12+ Chrome45 Firefox32+ Safari9+ */
			".copyWithin": "sky-core/polyfill/Array/prototype/copyWithin",
			/* Edge12+ Chrome46 Firefox34+ Safari9.1+ */
			".name": "sky-core/polyfill/Function/prototype/name",
			// ES2017.Array
			/* Edge14+ Chrome66+ Firefox66+ Safari9 */
			".values": "sky-core/polyfill/Array/prototype/values",
			// ES2017.String
			/* Chrome57+ Firefox40+ Safari9+ Edge15+ */
			".padEnd": "sky-core/polyfill/String/prototype/padEnd",
			".padStart": "sky-core/polyfill/String/prototype/padStart",
			/* ES2018 */
			/* Chrome63+ Firefox58+ Safari11.1+ Edge18+ */
			".finally": "sky-core/polyfill/Promise/prototype/finally",
			/* ES2019 */
			/* Chrome66+ Firefox61+ Safari12+ */
			".trimEnd": "sky-core/polyfill/String/prototype/trimEnd",
			".trimStart": "sky-core/polyfill/String/prototype/trimStart",
			/* Chrome69+ Firefox62+ Safari12+*/
			".flat": "sky-core/polyfill/Array/prototype/flat",
			".flatMap": "sky-core/polyfill/Array/prototype/flatMap",
			/* Chrome70+ Firefox63+ Safari12+*/
			// ".description": "sky-core/polyfill/Symbol/prototype/description",
			//ES2020
			/* Chrome73+ Firefox67+ Safari13+*/
			".matchAll": "sky-core/polyfill/String/prototype/matchAll",
			//ES2021
			/* Chrome85+ Firefox77+ Safari13.1+*/
			".replaceAll": "sky-core/polyfill/String/prototype/replaceAll",
			/* ES2023 */
			/* Chrome97+ Firefox104+ Safari15.4+*/
			".findLastIndex": "sky-core/polyfill/Array/prototype/findLastIndex",
			/* Chrome97+ Firefox104+ Safari15.4+*/
			".findLast": "sky-core/polyfill/Array/prototype/findLast",
			/* Chrome110+ Firefox115+ Safari16+*/
			".toReversed": "sky-core/polyfill/Array/prototype/toReversed",
			".toSorted": "sky-core/polyfill/Array/prototype/toSorted",
			".toSpliced": "sky-core/polyfill/Array/prototype/toSpliced",
			".with": "sky-core/polyfill/Array/prototype/with",
			/* Chrome111+ Firefox119+ Safari16.4+ */
			".isWellFormed": "sky-core/polyfill/String/prototype/isWellFormed",
			".toWellFormed": "sky-core/polyfill/String/prototype/toWellFormed",
		},
		// timer 不配置：setTimeout/setInterval 的额外参数传递仅 IE9- 不支持，
		// 本 tier 浏览器（Chrome63+/Safari10.1+/FF67+/Edge79+）全部原生支持
		exclude: [
			"tests/corejs/helpers/*",
			"native/**/*",
			"polyfill/**/*",
			"polyfill-*/**/*"
		]
	}),
	babel({
		babelHelpers: 'runtime',
		babelrc: false,
		compact: false,
		plugins: [
			["@babel/plugin-transform-runtime", {
				absoluteRuntime: false,
				corejs: false,
				helpers: true,
				regenerator: true,
				useESModules: true,
				version: babelRuntimeVersion
			}],
			// ES2019
			"@babel/plugin-transform-optional-catch-binding"
		],
		include: [
			"tests/corejs/**/*",
			"tests/mdn/**/*"
		]
	})
];