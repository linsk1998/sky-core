# sky-core

sky-core是一个处理浏览器兼容问题的polyfill库和工具库。

## 为什么把polyfill库和工具库写成同个库？

1. 浏览器的许多新增函数本就是工具函数
2. 许多工具函数的封装本就是处理兼容问题
3. 部分新增功能不能完美实现，有时必须使用函数调用

# 特色

* 专为按条件打包而设计，按照不同的浏览器分5个版本。在现代浏览器中就不会载入多余的兼容代码了。
* 包含许多Web API的polyfill。比如document.head等。
* 可以配合Typescript和Babel使用。
* 包含无污染版，和有污染版。如果一个有的库需要polyfill，有的不需要，则可以使用无污染版。

# 不同条件的兼容性

| 代号   | 支持特性            | 浏览器                                                                                  |
| ------ | ------------------- | --------------------------------------------------------------------------------------- |
| compat | IE9以下             | IE 5.5 ~ 8                                                                              |
| legacy | 低版本非IE浏览器    | Firefox<10 Chrome<30 Safari<7 Opera<17                                                  |
| modern | 不支持module        | IE 9 ~ 11, Chrome 29 ~ 62, Safari 8 ~ 10.0, Edge 12 ~ 18, Firefox 4 ~ 66, Opera 16 ~ 49 |
| es2015 | 支持module          | Chrome 63+, Safari 10.1+, Firefox 67+, Edge 79+, Opera 50+                              |
| 开发中 | 支持top-level-await | Chrome 89+, Safari 27+, Firefox 90+, Edge 89+, Opera 75+                                |

# 安装

```bash
npm i sky-core
```

# 使用

## 直接引入

```javascript
import "sky-core/polyfill/document/head";

console.log(document.head);
```

## 结合rollup插件自动引入polyfill

```javascript
//rollup.config.js
const polyfill = require("rollup-plugin-polyfill-inject");

module.exports = {
	plugins: [
		polyfill({
			polluting: {
				".includes": [
					"sky-core/polyfill/Array/prototype/includes",
					"sky-core/polyfill/String/prototype/includes"
				],
				"Set":"sky-core/polyfill/Set",
				"Map":"sky-core/polyfill/Map",
			},
			exclude: ["**/node_modules/sky-core/**"]
		})
	]
}
```

```javascript
//before
console.log([].includes('a'));
```

```javascript
//after
import "sky-core/polyfill/Array/prototype/includes";
import "sky-core/polyfill/String/prototype/includes";

console.log([].includes('a'));
```

## 结合rollup插件只在部分时候无污染引入polyfill

```javascript
//rollup.config.js
const polyfill = require("rollup-plugin-polyfill-inject");

module.exports = {
	plugins: [
		polyfill({
			pure: {
				"XMLHttpRequest":"sky-core/pure/XMLHttpRequest"
			},
			exclude: ["**/node_modules/sky-core/**"]
		})
	]
}
```

```javascript
// before
export const isIE6=!window.XMLHttpRequest;
export function get(url){
	var xhr=new XMLHttpRequest();
	return new Promise(function(){
		//...
	});
}
```

```javascript
// after
import injectXMLHttpRequest from "sky-core/pure/XMLHttpRequest";

export const isIE6=!window.XMLHttpRequest; //window.XXX和typeof XXX不会改变
export function get(url){
	var xhr=new injectXMLHttpRequest();
	return new Promise(function(){
		//...
	});
}
```


## 结合rollup插件以getter、setter方式引入polyfill

```javascript
//rollup.config.js
const polyfill = require("rollup-plugin-polyfill-inject");

module.exports = {
	plugins: [
		polyfill({
			getter: {
				"document.currentScript": ["sky-core/utils/getCurrentScript", 'getCurrentScript'],
				"window.innerWidth": ["sky-core/utils/getInnerWidth", 'getInnerWidth'],
				"innerWidth": ["sky-core/utils/getInnerWidth", 'getInnerWidth'],
			}
			exclude: ["**/node_modules/sky-core/**"]
		})
	]
}
```

```javascript
// before
console.log(innerWidth)
console.log(window.innerWidth)
```

```javascript
// after
import { getInnerWidth } from "sky-core/utils/getInnerWidth";

console.log(getInnerWidth())
console.log(getInnerWidth())
```

## 结合rollup插件在setTimeout、setInterval使用超过3个参数时才引入polyfill

```javascript
//rollup.config.js
const polyfill = require("rollup-plugin-polyfill-inject");

module.exports = {
	plugins: [
		polyfill({
			timer: {
				"setTimeout": "sky-core/pure/setTimeout",
				"setInterval": "sky-core/pure/setInterval"
			}
			exclude: ["**/node_modules/sky-core/**"]
		})
	]
}
```

```javascript
// before
let args = [0, 1, 2];
setTimeout(function() { }, 0);
setTimeout(function() { });
setTimeout(function() { }, ...args);
setTimeout.apply(window, args);
console.log(setTimeout);
```

```javascript
// after
import argsSetTimeout from "sky-core/pure/setTimeout";

let args = [0, 1, 2];
setTimeout(function() { }, 0);
setTimeout(function() { });
argsSetTimeout(function() { }, ...args);
argsSetTimeout.apply(window, args);
console.log(argsSetTimeout);
```

# 约定

在低版本浏览器下，部分功能是不能完全实现的。因此需要按照以下约定开发从而避免出现浏览器差异。

## 对象的特殊的成员

你的对象不允许占用“\_\_proto\_\_”、“constructor”这2个成员变量。否则原型相关功能可能运行不正确。如：Object.getPrototypeOf。

## Symbol成员表示

本项目将使用“@@”开头表示Symbol。如果您使用在对象中使用“@@”开头的成员，在Object.keys等函数中将被跳过。

## 不可枚举成员表示

本项目将使用“\_\_”开头命名不可枚举成员。且Symbol作key必须是不可枚举的。如果您使用在对象中使用“\_\_”开头的成员或Symbol，在Object.keys等函数中将被跳过。

## 不可在业务代码中使用defineProperty

defineProperty无法polyfill，因此不允许在业务代码中使用defineProperty。在框架中可以根据浏览器兼容情况进行降级处理。

# 不支持的功能

* 不支持IE11开发工具仿真IE8及以下版本（真机支持）。
* 不支持伪装成Native函数，函数toString()不会返回“native code”。（不影响使用）
* 不支持function.prototype.name。（这要rollup、Babel、Teser共同作用才能实现）
* 不支持不可枚举。（浏览器限制本来无法实现）
* Symbol WellKnow 只支持hasInstance、iterator。（浏览器限制本来无法实现）

# 参考项目

* [core-js](https://www.npmjs.com/package/core-js)
* [whatwg-fetch](https://www.npmjs.com/package/whatwg-fetch)
* [Blob.js](https://github.com/eligrey/Blob.js)
* [cookie-store](https://github.com/markcellus/cookie-store)

# 特性以及建议使用方式

+ 修复原生功能的，现有业务代码不太可能使用 if(xxx) 的方式进行业务层处理，因此建议直接由污染修复原生问题。
+ 无法完美实现原生功能的，推荐使用pure模式，业务上要考虑不支持的场景。
+ 原型链功能，推荐使用污染修复原生添加功能，因为非typescript无法知道对象类型，有可能是自定义类型，恰好有相同方法。

| 特性                              | 建议使用方式 | 原因                   |
| --------------------------------- | ------------ | ---------------------- |
| RegExp                            | polyfill     | 修复原生功能           |
| Event                             | pure         | DOM相关                |
| document.contains                 | polyfill     | 修复原生功能           |
| document.head                     | polyfill     | 修复原生功能           |
| document.scripts                  | polyfill     | 修复原生功能           |
| document.baseURI                  | polyfill     | 修复原生功能           |
| location.origin                   | polyfill     | 修复原生功能           |
| Element.prototype.contains        | polyfill     | 原型链功能             |
| Element.prototype.children        | polyfill     | 原型链功能             |
| Element.prototype.innerText       | polyfill     | 原型链功能             |
| localStorage                      | polyfill     | 修复原生功能           |
| sessionStorage                    | polyfill     | 修复原生功能           |
| Error                             | polyfill     | 修复原生功能           |
| XMLHttpRequest                    | pure         | 普遍用于环境判断       |
| Date                              | polyfill     | 修复原生功能           |
| Date.now                          | polyfill     | 功能完全               |
| Date.parse                        | polyfill     | 修复原生功能           |
| Date.prototype.toISOString        | polyfill     | 原型链功能             |
| Date.prototype.toJSON             | polyfill     | 原型链功能             |
| Date.prototype.toLocaleString     | polyfill     | 原型链功能             |
| Date.prototype.toLocaleDateString | polyfill     | 原型链功能             |
| Date.prototype.toLocaleTimeString | polyfill     | 原型链功能             |
| Date.prototype.toLocaleFormat     | polyfill     | 原型链功能             |
| parseInt                          | polyfill     | 修复原生功能           |
| JSON                              | polyfill     | 修复原生功能           |
| Object.getPrototypeOf             | pure         | 无法真正实现           |
| Object.create                     | pure         | 无法真正实现           |
| Object.defineProperty             | pure         | 无法真正实现           |
| Object.getOwnPropertyDescriptor   | pure         | 无法真正实现           |
| Object.getOwnPropertyNames        | pure         | 无法真正实现           |
| Object.defineProperties           | pure         | 无法真正实现           |
| Object.preventExtensions          | pure         | 无法真正实现           |
| Object.seal                       | pure         | 无法真正实现           |
| Object.freeze                     | pure         | 无法真正实现           |
| Object.isExtensible               | pure         | 无法真正实现           |
| Object.isSealed                   | pure         | 无法真正实现           |
| Object.isFrozen                   | pure         | 无法真正实现           |
| Object.setPrototypeOf             | pure         | 无法真正实现           |
| Object.keys                       | polyfill     | 功能完全               |
| Array.isArray                     | polyfill     | 修复原生功能           |
| Array ES5 遍历方法                | polyfill     | 原型链功能             |
| String.prototype.trim             | polyfill     | 原型链功能             |
| Function.prototype.bind           | polyfill     | 原型链功能             |
| Array.prototype.slice             | polyfill     | 修复原生功能           |
| Array.prototype.splice            | polyfill     | 修复原生功能           |
| Object.is                         | polyfill     | 功能完全               |
| Object.hasOwn                     | polyfill     | 功能完全               |
| Object.getOwnPropertyDescriptors  | pure         | 无法真正实现           |
| URL                               | polyfill     | 模块化依赖             |
| WeakMap                           | pure         | 无法真正实现           |
| Symbol                            | polyfill     | 模块化依赖             |
| Map                               | polyfill     | 修复原生功能           |
| Set                               | polyfill     | 修复原生功能           |
| WeakSet                           | pure         | 无法真正实现           |
| Promise                           | polyfill     | 功能完全               |
| Number.isNaN                      | polyfill     | 功能完全               |
| Number.isFinite                   | polyfill     | 功能完全               |
| Number.isInteger                  | polyfill     | 功能完全               |
| Number.isSafeInteger              | polyfill     | 功能完全               |
| Number.parseFloat                 | polyfill     | 功能完全               |
| Number.parseInt                   | polyfill     | 功能完全               |
| Number.EPSILON                    | polyfill     | 功能完全               |
| Number.MAX_SAFE_INTEGER           | polyfill     | 功能完全               |
| Number.MIN_SAFE_INTEGER           | polyfill     | 功能完全               |
| Math ES6 数值方法                 | polyfill     | 功能完全               |
| Array.from                        | polyfill     | 功能完全               |
| Array.of                          | polyfill     | 功能完全               |
| String.fromCodePoint              | polyfill     | 功能完全               |
| String.raw                        | polyfill     | 功能完全               |
| Object.assign                     | polyfill     | 功能完全               |
| Object.getOwnPropertySymbols      | polyfill     | 模块化依赖             |
| File                              | pure         | 模块化依赖             |
| Proxy                             | pure         | 无法真正实现           |
| Reflect                           | pure         | 无法真正实现           |
| setTimeout                        | 部分pure     | 仅在传入额外参数时引入 |
| setInterval                       | 部分pure     | 仅在传入额外参数时引入 |
| requestAnimationFrame             | pure         | 无法完美实现           |
| cancelAnimationFrame              | pure         | 无法完美实现           |
| String.prototype.includes         | polyfill     | 原型链功能             |
| requestIdleCallback               | pure         | 无法完美实现           |
| cancelIdleCallback                | pure         | 无法完美实现           |
| Array.prototype.includes          | polyfill     | 原型链功能             |
| URLSearchParams                   | polyfill     | 模块化依赖             |
| Object.entries                    | polyfill     | 功能完全               |
| Object.values                     | polyfill     | 功能完全               |
| String.prototype.padStart         | polyfill     | 原型链功能             |
| String.prototype.padEnd           | polyfill     | 原型链功能             |
| Promise.prototype.finally         | polyfill     | 原型链功能             |
| String.prototype.trimStart        | polyfill     | 原型链功能             |
| String.prototype.trimEnd          | polyfill     | 原型链功能             |
| Array.prototype.flat              | polyfill     | 原型链功能             |
| Array.prototype.flatMap           | polyfill     | 原型链功能             |
| globalThis                        | polyfill     | 功能完全               |
| queueMicrotask                    | polyfill     | 功能完全               |
| Object.fromEntries                | polyfill     | 功能完全               |
| String.prototype.matchAll         | polyfill     | 原型链功能             |
| Promise.allSettled                | polyfill     | 功能完全               |
| Promise.any                       | polyfill     | 功能完全               |
| AggregateError                    | polyfill     | 功能完全               |
| String.prototype.replaceAll       | polyfill     | 原型链功能             |
| String.prototype.at               | polyfill     | 原型链功能             |
| Array.prototype.at                | polyfill     | 原型链功能             |
| crypto.randomUUID                 | pure         | 含名字空间             |
| Array.prototype.findLast          | polyfill     | 原型链功能             |
| Array.prototype.findLastIndex     | polyfill     | 原型链功能             |
| structuredClone                   | polyfill     | 无法真正实现           |
| Array.prototype.toReversed        | polyfill     | 原型链功能             |
| Array.prototype.toSorted          | polyfill     | 原型链功能             |
| Array.prototype.toSpliced         | polyfill     | 原型链功能             |
| Array.prototype.with              | polyfill     | 原型链功能             |
| String.prototype.isWellFormed     | polyfill     | 原型链功能             |
| String.prototype.toWellFormed     | polyfill     | 原型链功能             |
| Object.groupBy                    | polyfill     | 功能完全               |
| Map.groupBy                       | polyfill     | 功能完全               |
| Promise.withResolvers             | polyfill     | 功能完全               |
| Array.fromAsync                   | polyfill     | 功能完全               |
| Set.prototype.union               | polyfill     | 原型链功能             |
| Set.prototype.intersection        | polyfill     | 原型链功能             |
| Set.prototype.difference          | polyfill     | 原型链功能             |
| Set.prototype.symmetricDifference | polyfill     | 原型链功能             |
| Set.prototype.isSubsetOf          | polyfill     | 原型链功能             |
| Set.prototype.isSupersetOf        | polyfill     | 原型链功能             |
| Set.prototype.isDisjointFrom      | polyfill     | 原型链功能             |
| Iterator                          | polyfill     | 修复原生功能           |
| Error.isError                     | polyfill     | 功能完全               |
