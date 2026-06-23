// 不同级别的混淆配置

// 轻度混淆 - 适合开发环境，保持较好的可读性
const lightObfuscation = {
  compact: true,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  debugProtection: false,
  disableConsoleOutput: false,
  identifierNamesGenerator: 'hexadecimal',
  log: false,
  numbersToExpressions: false,
  renameGlobals: false,
  selfDefending: false,
  simplify: true,
  splitStrings: false,
  stringArray: true,
  stringArrayEncoding: ['none'],
  stringArrayThreshold: 0.5,
  transformObjectKeys: false,
  unicodeEscapeSequence: false,
  comments: false,
  reservedNames: ['main', 'bootstrap', 'NestFactory', 'create'],
  reservedStrings: []
};

// 中度混淆 - 平衡安全性和性能
const mediumObfuscation = {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.5,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.3,
  debugProtection: false,
  debugProtectionInterval: 0,
  disableConsoleOutput: true,
  identifierNamesGenerator: 'hexadecimal',
  log: false,
  numbersToExpressions: true,
  renameGlobals: false,
  selfDefending: true,
  simplify: true,
  splitStrings: true,
  splitStringsChunkLength: 10,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  transformObjectKeys: true,
  unicodeEscapeSequence: false,
  comments: false,
  reservedNames: ['main', 'bootstrap', 'NestFactory', 'create'],
  reservedStrings: []
};

// 高度混淆 - 最大安全性，可能影响性能
const highObfuscation = {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.4,
  debugProtection: true,
  debugProtectionInterval: 2000,
  disableConsoleOutput: true,
  identifierNamesGenerator: 'hexadecimal',
  log: false,
  numbersToExpressions: true,
  renameGlobals: false,
  selfDefending: true,
  simplify: true,
  splitStrings: true,
  splitStringsChunkLength: 5,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  transformObjectKeys: true,
  unicodeEscapeSequence: true,
  comments: false,
  reservedNames: ['main', 'bootstrap', 'NestFactory', 'create'],
  reservedStrings: []
};

// 当前使用的配置（中度混淆）
const currentConfig = mediumObfuscation;

module.exports = {
  light: lightObfuscation,
  medium: mediumObfuscation,
  high: highObfuscation,
  current: currentConfig
}; 