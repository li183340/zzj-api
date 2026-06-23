const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');
const configs = require('../obfuscator.configs.js');

// 获取命令行参数
const args = process.argv.slice(2);
const level = args[0] || 'current'; // 默认使用当前配置

// 选择混淆配置
let config;
switch (level) {
  case 'light':
    config = configs.light;
    console.log('使用轻度混淆配置');
    break;
  case 'medium':
    config = configs.medium;
    console.log('使用中度混淆配置');
    break;
  case 'high':
    config = configs.high;
    console.log('使用高度混淆配置');
    break;
  default:
    config = configs.current;
    console.log('使用默认混淆配置');
}

// 递归遍历目录
function walkDir(dir, callback) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath, callback);
    } else if (stat.isFile() && file.endsWith('.js')) {
      callback(filePath);
    }
  });
}

// 混淆单个文件
function obfuscateFile(filePath) {
  try {
    console.log(`混淆文件: ${filePath}`);
    
    const code = fs.readFileSync(filePath, 'utf8');
    const obfuscatedCode = JavaScriptObfuscator.obfuscate(code, config).getObfuscatedCode();
    
    fs.writeFileSync(filePath, obfuscatedCode);
    console.log(`✓ 完成混淆: ${filePath}`);
  } catch (error) {
    console.error(`✗ 混淆失败: ${filePath}`, error.message);
  }
}

// 主函数
function main() {
  const distPath = path.join(__dirname, '../dist');
  
  if (!fs.existsSync(distPath)) {
    console.error('错误: dist 目录不存在，请先运行 npm run build');
    process.exit(1);
  }
  
  console.log(`开始混淆 dist 目录中的 JavaScript 文件... (级别: ${level})`);
  
  walkDir(distPath, obfuscateFile);
  
  console.log('混淆完成！');
  console.log('\n使用方法:');
  console.log('  npm run obfuscate light   - 轻度混淆');
  console.log('  npm run obfuscate medium  - 中度混淆');
  console.log('  npm run obfuscate high    - 高度混淆');
}

main(); 