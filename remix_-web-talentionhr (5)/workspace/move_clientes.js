const fs = require('fs');
const content = fs.readFileSync('src/pages/Home.tsx', 'utf-8');

const regex = /(\s*\{\/\*\s*Sección: Clientes \(TEXTURED & LINE DESIGN\) \*\/\}\s*<section className="py-32 relative overflow-hidden z-10 border-t border-slate-100" id="clientes">[\s\S]*?<\/section>)/;
const match = content.match(regex);
if (match) {
  const block = match[1];
  let newContent = content.replace(block, '');
  const insertRegex = /(\{\/\*\s*Sección: Una solución pensada para conectar personas)/;
  newContent = newContent.replace(insertRegex, block.trim() + '\n\n      $1');
  fs.writeFileSync('src/pages/Home.tsx', newContent);
  console.log('Moved successfully!');
} else {
  console.log('Could not find chunk');
}
