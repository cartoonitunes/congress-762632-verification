// Verification script for Congress DAO 0xb3d47f987c3ffbdf946e356794bbaa054d7c6c0c
// Compiled with soljson-v0.1.7+commit.b4e666cc.js, optimizer=1
var fs = require('fs');
var soljson = require('./soljson-v0.1.7+commit.b4e666cc.js');
var solcPkg = require('./node_modules/solc');
var solc = solcPkg.setupMethods(soljson);

var src = fs.readFileSync('./Congress.sol', 'utf8');
var output = solc.compile(src, 1);

if (output.errors) {
    console.log('Errors:', output.errors);
    process.exit(1);
}

var runtime = output.contracts['Congress'].runtimeBytecode;
var target = fs.readFileSync('./target_runtime.txt', 'utf8').trim();

if (runtime === target) {
    console.log('SUCCESS: Exact bytecode match!');
    console.log('Runtime size:', runtime.length/2, 'bytes');
} else {
    console.log('MISMATCH');
    console.log('Compiled size:', runtime.length/2);
    console.log('Target size:', target.length/2);
}
