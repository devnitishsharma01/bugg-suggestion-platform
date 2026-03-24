const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const fs = require('fs');

const code = fs.readFileSync('./src/App.js', 'utf-8');

const ast = parser.parse(code, {
    sourceType: 'module',
    plugins: ['jsx']
});

traverse(ast, {
    CallExpression(path) {
        const node = path.node;
        if (node.callee.name === 'useEffect') {
            const dependencies = node.arguments[1];
            if (!dependencies || dependencies.elements.length === 0) {
                console.log(`Warning: Missing dependencies in useEffect at line ${node.loc.start.line}`);
            }
        }
    }
});
