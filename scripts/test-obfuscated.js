const { spawn } = require('child_process');
const path = require('path');

console.log('测试混淆后的代码...');

// 测试混淆后的代码是否能正常启动
const testProcess = spawn('node', ['dist/main.js'], {
  stdio: 'pipe',
  timeout: 10000 // 10秒超时
});

let output = '';
let errorOutput = '';

testProcess.stdout.on('data', (data) => {
  output += data.toString();
});

testProcess.stderr.on('data', (data) => {
  errorOutput += data.toString();
});

testProcess.on('close', (code) => {
  if (code === 0) {
    console.log('✓ 混淆后的代码启动成功！');
    console.log('输出:', output);
  } else {
    console.log('✗ 混淆后的代码启动失败');
    console.log('错误输出:', errorOutput);
  }
});

testProcess.on('error', (error) => {
  console.log('✗ 启动过程中发生错误:', error.message);
});

// 5秒后强制结束测试
setTimeout(() => {
  if (!testProcess.killed) {
    testProcess.kill();
    console.log('测试超时，已强制结束');
  }
}, 5000); 