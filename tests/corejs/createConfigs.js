
/**
 * corejs 测试的四套构建配置（compat / legacy / modern / es2015）工厂。
 *
 * 每套的 babel 降级和 polyfill 注入都由对应的 conditional-<tier>.js 自包含维护。
 * 本文件只负责组装公共插件（sky 解析 / nodeResolve / importPlugin）。
 *
 * - rollup CLI（npm run build:corejs-test）：createConfigs() 保持原有行为，
 *   从 tests/corejs/index.js 构建到 tests/corejs/dest/。
 * - 编程式调用（npm run test:local）：
 *   createConfig(tier, { entry, plugins, outputFile })，
 *   entry 可为虚拟入口 id，配合虚拟入口插件使用。
 */

const importPlugin = require("rollup-plugin-import");
const nodeResolve = require("@rollup/plugin-node-resolve");
const createSkyPlugin = require("../../createRollupPlugin");

var DEFAULT_OUTPUT_FILES = {
	compat: "tests/corejs/dest/compat.js",
	legacy: "tests/corejs/dest/legacy.js",
	modern: "tests/corejs/dest/modern.js",
	es2015: "tests/corejs/dest/es2015.js"
};

/**
 * @param {"compat"|"legacy"|"modern"|"es2015"} tier
 * @param {object} [options]
 * @param {string}  [options.entry="tests/corejs/index.js"]
 * @param {Array}   [options.plugins] 追加到最前面的插件（如虚拟入口）
 * @param {string}  [options.outputFile]
 */
function createConfig(tier, options) {
	options = options || {};
	var plugins = [];
	if(options.plugins) {
		plugins = plugins.concat(options.plugins);
	}
	plugins.push(
		createSkyPlugin(tier),
		nodeResolve(),
		importPlugin({
			libraryName: "sky-core",
			libraryDirectory: "utils"
		}),
		...require("../conditional-" + tier)
	);
	return {
		tier: tier,
		inputOptions: {
			input: options.entry || 'tests/corejs/index.js',
			treeshake: false,
			plugins: plugins
		},
		outputOptions: {
			strict: false,
			file: options.outputFile || DEFAULT_OUTPUT_FILES[tier],
			format: 'iife'
		}
	};
}

/** 四套配置（rollup CLI 默认行为） */
function createConfigs(options) {
	return ["compat", "legacy", "modern", "es2015"].map(function(tier) {
		return toRollupCliConfig(createConfig(tier, options));
	});
}

function toRollupCliConfig(config) {
	return {
		input: config.inputOptions.input,
		treeshake: config.inputOptions.treeshake,
		plugins: config.inputOptions.plugins,
		output: config.outputOptions
	};
}

exports.createConfig = createConfig;
exports.createConfigs = createConfigs;
