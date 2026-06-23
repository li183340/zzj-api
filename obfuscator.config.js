module.exports = {
  // 压缩代码
  compact: true,
  
  // 控制流扁平化 - 使代码更难理解
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  
  // 死代码注入 - 添加无用的代码来混淆
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.4,
  
  // 调试保护 - 防止在调试器中运行
  debugProtection: false,
  debugProtectionInterval: 0,
  
  // 禁用控制台输出
  disableConsoleOutput: true,
  
  // 标识符名称生成器 - 使用十六进制名称
  identifierNamesGenerator: 'hexadecimal',
  
  // 日志输出
  log: false,
  
  // 数字转表达式
  numbersToExpressions: true,
  
  // 重命名全局变量
  renameGlobals: false,
  
  // 自我保护 - 检测代码是否被修改
  selfDefending: true,
  
  // 简化代码
  simplify: true,
  
  // 分割字符串
  splitStrings: true,
  splitStringsChunkLength: 10,
  
  // 字符串数组转换
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.75,
  
  // 转换对象键名
  transformObjectKeys: true,
  
  // Unicode 转义序列
  unicodeEscapeSequence: false,
  
  // 保留注释（可选）
  comments: false,
  
  // 保留函数名（可选，对于 NestJS 可能需要保留一些）
  reservedNames: ['main', 'bootstrap', 'NestFactory', 'create'],
  
  // 保留字符串（可选）
  reservedStrings: []
}; 