const polyfill = require("rollup-plugin-polyfill-inject");
const { babel } = require("@rollup/plugin-babel");
const babelRuntimeVersion = require("@babel/runtime/package.json").version;

module.exports = [
	polyfill({
		polluting: {

			// ES3
			".slice": "sky-core/polyfill/Array/prototype/slice",
			".splice": "sky-core/polyfill/Array/prototype/splice",
			//简易版的实现，仅适用于解析内容安全的json
			// IE8+ Chrome4+ Safari4+ Firfox3.5+ Opera11.5+
			"JSON": "sky-core/polyfill/JSON",
			//其他对象的自动转JSON
			"JSON.stringify": [
				// IE8+ Chrome4+ Safari4+ Firfox2+ Opera11.5+
				"sky-core/polyfill/Date/prototype/toJSON"
			],
			".toJSON": [
				"sky-core/polyfill/Date/prototype/toJSON"
			],
			//这个实现基于IE的userData功能，只在同目录的HTML有效。如果需要html跨目录，要使用flash版的polyfill
			// IE8+ Chrome4+ Safari4+ Firfox3.5+ Opera11.5+
			"localStorage": "sky-core/polyfill/localStorage",
			"sessionStorage": "sky-core/polyfill/sessionStorage",
			// IE10+ Chrome4+ Safari3.1+ Firfox4+ Opera11.5+
			// "console": "sky-core/polyfill/console",
			// breaking change
			// Firefox4+ Safari5.1+ Opera15+
			'.toFixed': "sky-core/polyfill/Number/prototype/toFixed",

			//ES5 Array
			".indexOf": "sky-core/polyfill/Array/prototype/indexOf",
			".lastIndexOf": "sky-core/polyfill/Array/prototype/lastIndexOf",
			".forEach": "sky-core/polyfill/Array/prototype/forEach",
			".filter": "sky-core/polyfill/Array/prototype/filter",
			".map": "sky-core/polyfill/Array/prototype/map",
			".some": "sky-core/polyfill/Array/prototype/some",
			".every": "sky-core/polyfill/Array/prototype/every",

			// toLocaleFormat 这个只有火狐支持，非标准
			".toLocaleFormat": "sky-core/polyfill/Date/prototype/toLocaleFormat",
			/* IE9+ Firefox2+ Safari4+ Opera11.5+ */
			".toISOString": "sky-core/polyfill/Date/prototype/toISOString",
			//部分版本chrome，toLocaleString只支持英文，这里给替换成了一个全球可读性都比较好的格式
			// ".toLocaleDateString": "sky-core/polyfill/Date/prototype/toLocaleDateString",
			// ".toLocaleString": "sky-core/polyfill/Date/prototype/toLocaleString",
			// ".toLocaleTimeString": "sky-core/polyfill/Date/prototype/toLocaleTimeString",
			/* IE9+ Firefox3+ Safari4+ Opera11.5+ */
			".reduce": "sky-core/polyfill/Array/prototype/reduce",
			".reduceRight": "sky-core/polyfill/Array/prototype/reduceRight",
			/* IE10+ Firefox3.5+ Safari5+ Opera11.5+ */
			".trim": "sky-core/polyfill/String/prototype/trim",

			// IE9+ Chrome4+ Safari5.1+ Firfox4+ Opera11.5+
			'document.head': "sky-core/polyfill/document/head",
			// Edge12+ Safari4+ Chrome4+ Firfox4+ Opera11.5+
			'document.baseURI': "sky-core/polyfill/document/baseURI",
			// IE8- 没有 document.contains，经 document.all 遍历实现
			'document.contains': "sky-core/polyfill/document/contains",

			// IE9+ Safari4+ Chrome4+ Firfox2+ Opera11.5+
			"Date.now": "sky-core/polyfill/Date/now",
			// 补 date-only → UTC（IE8- 原生 parse 完全无法解析 ISO）
			"Date.parse": "sky-core/polyfill/Date/parse",
			// IE9+ Safari5.1+ Chrome6+ Firfox4+ Opera11.5+
			"Date": "sky-core/polyfill/Date/constructor",
			/* IE9+ Firefox4+ Safari5+ Opera11.5+ */
			"Array.isArray": "sky-core/polyfill/Array/isArray",
			// breaking change
			// IE9+ Chrome23+ Safari6+ Firfox21+ Opera15+
			'parseInt': "sky-core/polyfill/parseInt",

			/* IE9+ Firefox3.5+ Safari5+ Opera12.1+ */
			"Object.getPrototypeOf": "sky-core/polyfill/Object/getPrototypeOf",
			/* IE9+ Firefox4+ Safari5+ Opera12.1+ */
			"Object.keys": "sky-core/polyfill/Object/keys",
			/* IE9+ Firefox4+ Safari5+ Opera12.1+ */
			// "Object.defineProperty": "sky-core/polyfill/Object/defineProperty",
			/* IE9+ Firefox4+ Safari5+ Opera12.1+ */
			"Object.getOwnPropertyDescriptor": "sky-core/polyfill/Object/getOwnPropertyDescriptor",
			/* IE9+ Firefox4+ Safari5+ Opera12.1+ */
			"Object.getOwnPropertyNames": "sky-core/polyfill/Object/getOwnPropertyNames",
			/* IE9+ Firefox4+ Safari5.1+ Opera12.1+ */
			// "Object.defineProperties": "sky-core/polyfill/Object/defineProperties",
			/* IE11+ Chrome34+ Firefox31+ Safari9+ Opera12.1+ */
			// "Object.setPrototypeOf": "sky-core/polyfill/Object/setPrototypeOf",
			/* Edge12+ Chrome19 Firefox22+ Safari9+ */
			"Object.is": "sky-core/polyfill/Object/is",

			/* IE11+ Firefox4+ Chrome7+ Safari5.1+ Opera12.1+ */
			".bind": "sky-core/polyfill/Function/prototype/bind",

			// IE11+ Chrome8+ Safari5.1+ Firfox21+ Opera15+
			'location.origin': "sky-core/polyfill/location",
			// Edge12+ Chrome15+ Firefox11+ Safari6+ Opera11.5+
			'Event': "sky-core/polyfill/Event",
			// ".children": "sky-core/polyfill/Element/prototype/children",
			// ".contains": "sky-core/polyfill/Element/prototype/contains",
			// ".innerText": "sky-core/polyfill/Element/prototype/innerText",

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
			// Chrome41+ Edge12 Safari9+ Firfox32+ Opera32+
			"Array.from": [
				"sky-core/polyfill/Array/from",
				"sky-core/polyfill/Array/prototype/@@iterator",
				"sky-core/polyfill/String/prototype/@@iterator"
			],
			"Symbol.iterator": [
				"sky-core/polyfill/Array/prototype/@@iterator",
				"sky-core/polyfill/String/prototype/@@iterator"
			],

			/* Edge12+ Chrome32 Firefox27+ Safari7+ */
			"Promise": "sky-core/polyfill/Promise",
			/* Edge12+ Chrome19+ Firefox16+ Safari9+ */
			"Number.isNaN": "sky-core/polyfill/Number/isNaN",
			"Number.isFinite": "sky-core/polyfill/Number/isFinite",
			/* Edge12+ Chrome34+ Firefox16+ Safari9+ */
			"Number.isInteger": "sky-core/polyfill/Number/isInteger",
			/* Edge12+ Chrome34+ Firefox25+ Safari9+ */
			"Number.EPSILON": "sky-core/polyfill/Number/EPSILON",
			"Number.parseFloat": "sky-core/polyfill/Number/parseFloat",
			"Number.parseInt": "sky-core/polyfill/Number/parseInt",
			/* Edge12+ Chrome34+ Firefox31+ Safari9+ */
			"Number.isSafeInteger": "sky-core/polyfill/Number/isSafeInteger",
			/* Edge12+ Chrome34+ Firefox32+ Safari9+ */
			"Number.MAX_SAFE_INTEGER": "sky-core/polyfill/Number/MAX_SAFE_INTEGER",
			"Number.MIN_SAFE_INTEGER": "sky-core/polyfill/Number/MIN_SAFE_INTEGER",
			/* IE11+ Chrome36 Firefox6+ Safari8+ */
			"WeakMap": "sky-core/polyfill/WeakMap",
			/* IE11+ Chrome36 Firefox34+ Safari9+ */
			"WeakSet": "sky-core/polyfill/WeakSet",
			/* IE11+ Chrome38 Firefox13+ Safari8+ */
			"Map": "sky-core/polyfill/Map",
			"Set": "sky-core/polyfill/Set",
			/* Edge12+ Chrome28 Firefox20+ Safari7+ */
			"Math.imul": "sky-core/polyfill/Math/imul",
			/* Edge12+ Chrome38 Firefox31+ Safari7+ */
			"Math.acosh": "sky-core/polyfill/Math/acosh",
			"Math.asinh": "sky-core/polyfill/Math/asinh",
			"Math.atanh": "sky-core/polyfill/Math/atanh",
			"Math.cbrt": "sky-core/polyfill/Math/cbrt",
			"Math.cosh": "sky-core/polyfill/Math/cosh",
			"Math.expm1": "sky-core/polyfill/Math/expm1",
			"Math.log10": "sky-core/polyfill/Math/log10",
			"Math.log1p": "sky-core/polyfill/Math/log1p",
			"Math.log2": "sky-core/polyfill/Math/log2",
			"Math.sinh": "sky-core/polyfill/Math/sinh",
			"Math.tanh": "sky-core/polyfill/Math/tanh",
			"Math.trunc": "sky-core/polyfill/Math/trunc",
			/* Edge12+ Chrome38 Firefox25+ Safari9+ */
			"Math.sign": "sky-core/polyfill/Math/sign",
			/* Edge12+ Chrome38 Firefox26+ Safari8+ */
			"Math.fround": "sky-core/polyfill/Math/fround",
			/* Edge12+ Chrome38 Firefox27+ Safari8+ */
			"Math.hypot": "sky-core/polyfill/Math/hypot",
			/* Edge12+ Chrome38 Firefox31+ Safari7+ */
			"Math.clz32": "sky-core/polyfill/Math/clz32",
			/* Edge12+ Chrome41 Firefox29+ Safari9+ */
			"String.fromCodePoint": "sky-core/polyfill/String/fromCodePoint",
			/* Edge12+ Chrome41 Firefox34+ Safari9+ */
			"String.raw": "sky-core/polyfill/String/raw",
			/* Edge12+ Chrome45 Firefox25+ Safari9+ */
			"Array.of": "sky-core/polyfill/Array/of",
			/* Edge12+ Chrome45 Firefox34+ Safari9+ */
			"Object.assign": "sky-core/polyfill/Object/assign",
			/* Edge12+ Chrome38+ Firefox36+ Safari9+ */
			"Object.getOwnPropertySymbols": "sky-core/polyfill/Object/getOwnPropertySymbols",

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

			//ES2017.Object
			/* Chrome54+ Firefox47+ Safari10.1+ Edge14+ */
			"Object.entries": "sky-core/polyfill/Object/entries",
			"Object.values": "sky-core/polyfill/Object/values",
			/* Chrome54+ Firefox50+ Safari10+ Edge15+ */
			"Object.getOwnPropertyDescriptors": "sky-core/polyfill/Object/getOwnPropertyDescriptors",
			// ES2017.String
			/* Chrome57+ Firefox40+ Safari9+ Edge15+ */
			".padEnd": "sky-core/polyfill/String/prototype/padEnd",
			".padStart": "sky-core/polyfill/String/prototype/padStart",
			// ES2017.Array
			/* Chrome66+ Firefox66+ Safari9 Edge14+ */
			".values": "sky-core/polyfill/Array/prototype/values",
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
			//Web API
			/* Chrome71+ Firefox69+ Safari12.1+ */
			"queueMicrotask": "sky-core/polyfill/queueMicrotask",
			//ES2019
			/* Chrome73+ Firefox63+ Safari12.1+ */
			"Object.fromEntries": "sky-core/polyfill/Object/fromEntries",
			/* ES2020 */
			/* Chrome71+ Firefox65+ Safari12.1+*/
			'globalThis': "sky-core/polyfill/globalThis",
			//ES2020
			/* Chrome73+ Firefox67+ Safari13+*/
			".matchAll": "sky-core/polyfill/String/prototype/matchAll",
			//ES2021
			/* Chrome76+ Firefox71+ Safari13+*/
			'Promise.allSettled': "sky-core/polyfill/Promise/allSettled",
			/* Chrome85+ Firefox79+ Safari14+*/
			'Promise.any': "sky-core/polyfill/Promise/any",
			'AggregateError': "sky-core/polyfill/AggregateError",
			//ES2021
			/* Chrome85+ Firefox77+ Safari13.1+*/
			".replaceAll": "sky-core/polyfill/String/prototype/replaceAll",
			/* Chrome93+ Firefox91+ Safari15+*/
			'Error': "sky-core/polyfill/Error", // cause
			/* Chrome93+ Firefox92+ Safari15.4+*/
			"Object.hasOwn": "sky-core/polyfill/Object/hasOwn",
			/* ES2023 */
			/* Chrome97+ Firefox104+ Safari15.4+*/
			".findLastIndex": "sky-core/polyfill/Array/prototype/findLastIndex",
			/* Chrome97+ Firefox104+ Safari15.4+*/
			".findLast": "sky-core/polyfill/Array/prototype/findLast",
			/* Chrome98+ Firefox94+ Safari15.4+*/
			"structuredClone": "sky-core/polyfill/structuredClone",
			/* Chrome110+ Firefox115+ Safari16+*/
			".toReversed": "sky-core/polyfill/Array/prototype/toReversed",
			".toSorted": "sky-core/polyfill/Array/prototype/toSorted",
			".toSpliced": "sky-core/polyfill/Array/prototype/toSpliced",
			".with": "sky-core/polyfill/Array/prototype/with",
			/* Chrome111+ Firefox119+ Safari16.4+ */
			".isWellFormed": "sky-core/polyfill/String/prototype/isWellFormed",
			".toWellFormed": "sky-core/polyfill/String/prototype/toWellFormed",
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

			// URL 不可变（无属性 setter），修改属性的用例不适用；需与 URLSearchParams 一同引入
			"URL": "sky-core/polyfill/URL",
			// URLSearchParams 迭代接口：原生被整体替换为 impl 时需要补；
			// 保留原生的浏览器已自带，各模块在 definePrototype 处自动 no-op
			"URLSearchParams": [
				"sky-core/polyfill/URLSearchParams",
				"sky-core/polyfill/URLSearchParams/prototype/entries",
				"sky-core/polyfill/URLSearchParams/prototype/keys",
				"sky-core/polyfill/URLSearchParams/prototype/values",
				"sky-core/polyfill/URLSearchParams/prototype/@@iterator"
			],

		},
		pure: {
			"Proxy": "sky-core/pure/Proxy",
			"Proxy.revocable": "sky-core/pure/Proxy/revocable",
			// 由于有比较多的库使用XMLHttpRequest来判断浏览器版本，污染全局变量会导致判断错误，因此建议只在需要用的地方注入
			"XMLHttpRequest": "sky-core/pure/XMLHttpRequest",
			/* IE9+ Firefox4+ Safari5+ Opera12.5+ */
			"Object.create": "sky-core/pure/Object/create",
			/* IE9+ Chrome5+ Firefox4+ Safari5.1+ Opera12.1+ */
			"Object.defineProperty": "sky-core/pure/Object/defineProperty",
			/* IE9+ Chrome5+ Firefox4+ Safari5+ Opera12.1+ */
			"Object.defineProperties": "sky-core/pure/Object/defineProperties",

			/* IE9+ Chrome6+ Firefox4+ Safari5.1+ Opera12.1+ */
			"Object.preventExtensions": "sky-core/pure/Object/preventExtensions",
			"Object.seal": "sky-core/pure/Object/seal",
			"Object.freeze": "sky-core/pure/Object/freeze",
			"Object.isExtensible": "sky-core/pure/Object/isExtensible",
			"Object.isSealed": "sky-core/pure/Object/isSealed",
			"Object.isFrozen": "sky-core/pure/Object/isFrozen",

			"Object.defineProperty": "sky-core/pure/Object/defineProperty",
			"Object.defineProperties": "sky-core/pure/Object/defineProperties",
			"Symbol.hasInstance": "sky-core/pure/Symbol/hasInstance",
			"Symbol.asyncIterator": "sky-core/pure/Symbol/asyncIterator",
			"Symbol.hasInstance": "sky-core/pure/Symbol/hasInstance",
			"Symbol.iterator": "sky-core/pure/Symbol/iterator",
			"Symbol.for": "sky-core/pure/Symbol/for",
			"Symbol.keyFor": "sky-core/pure/Symbol/keyFor",
			"Symbol": "sky-core/pure/Symbol",

			// 以下自原 @rollup/plugin-inject 的独立调用迁入（引用替换语义同 pure）
			"Object.setPrototypeOf": "sky-core/pure/Object/setPrototypeOf",
			"Reflect.construct": "sky-core/pure/Reflect/construct",
			"Reflect.get": "sky-core/pure/Reflect/get",
			"Reflect.set": "sky-core/pure/Reflect/set",
			"Reflect.apply": "sky-core/pure/Reflect/apply",
			"Reflect.defineProperty": "sky-core/pure/Reflect/defineProperty",
			"Reflect.deleteProperty": "sky-core/pure/Reflect/deleteProperty",
			"Reflect.getOwnPropertyDescriptor": "sky-core/pure/Reflect/getOwnPropertyDescriptor",
			"Reflect.getPrototypeOf": "sky-core/pure/Reflect/getPrototypeOf",
			"Reflect.has": "sky-core/pure/Reflect/has",
			"Reflect.isExtensible": "sky-core/pure/Reflect/isExtensible",
			"Reflect.ownKeys": "sky-core/pure/Reflect/ownKeys",
			"Reflect.preventExtensions": "sky-core/pure/Reflect/preventExtensions",
			"Reflect.setPrototypeOf": "sky-core/pure/Reflect/setPrototypeOf",
		},
		timer: {
			"setTimeout": "sky-core/pure/setTimeout",
			"setInterval": "sky-core/pure/setInterval",
		},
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
			"@babel/plugin-transform-optional-catch-binding",
			"@babel/plugin-transform-json-strings",
			// ES2018
			"@babel/plugin-transform-async-generator-functions",
			"@babel/plugin-transform-named-capturing-groups-regex",
			["@babel/plugin-transform-object-rest-spread", { loose: true, "useBuiltIns": true }],
			// ES2016
			"@babel/plugin-transform-exponentiation-operator",
			// ES2015
			"@babel/plugin-transform-arrow-functions",
			"@babel/plugin-transform-block-scoping",
			["@babel/plugin-transform-classes", { loose: true }],
			["@babel/plugin-transform-computed-properties", { loose: true }],
			["@babel/plugin-transform-destructuring", { loose: true, "useBuiltIns": true }],
			"@babel/plugin-transform-duplicate-keys",
			["@babel/plugin-transform-for-of", { loose: true }],
			"@babel/plugin-transform-instanceof",
			"@babel/plugin-transform-literals",
			"@babel/plugin-transform-new-target",
			["@babel/plugin-transform-parameters", { loose: true }],
			"@babel/plugin-transform-shorthand-properties",
			["@babel/plugin-transform-spread", { loose: true }],
			["@babel/plugin-transform-template-literals", { loose: true }],
			"@babel/plugin-transform-typeof-symbol"
		],
		include: [
			"tests/corejs/**/*",
			"tests/mdn/**/*"
		]
	}),
	babel({
		babelHelpers: 'bundled',
		babelrc: false,
		compact: false,
		plugins: [
			"@babel/plugin-transform-member-expression-literals",
			"@babel/plugin-transform-property-literals",
			"@babel/plugin-transform-reserved-words",
			"@babel/plugin-transform-jscript"
		]
	})
];
