const fs = require('fs');
const path = require('path');

const uiDir = path.join(__dirname, 'src', 'components', 'ui');

function convertFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove "use client";
  content = content.replace(/^\s*(?:'|")use client(?:'|");\s*\r?\n/m, '');

  // Remove type imports
  content = content.replace(/import\s+{(?:[^}]*?)}\s+from\s+['"][^'"]+['"];?/gm, (match) => {
    // If it's a type-only import, remove it completely
    if (match.startsWith('import type ') || match.includes('import { type ')) {
       let newMatch = match.replace(/type\s+\w+,?/g, '').replace(/{\s*}/g, '');
       if (newMatch.includes('import from') || newMatch.includes('import  from')) return '';
       return newMatch;
    }
    return match;
  });
  
  // Remove `type ` from imports inside curly braces
  content = content.replace(/,\s*type\s+\w+/g, '');
  content = content.replace(/{\s*type\s+\w+\s*,?/g, '{ ');
  content = content.replace(/import\s+type\s+{[^}]+}\s+from/g, 'import { ');

  // Remove interfaces
  content = content.replace(/^export\s+interface\s+\w+[\s\S]*?^}/gm, '');
  
  // Remove type aliases
  content = content.replace(/^type\s+\w+(?:<[^>]+>)?\s*=[\s\S]*?(?:;|^}$)/gm, '');

  // Remove React.forwardRef<Generic, Props>
  content = content.replace(/React\.forwardRef<[^>]+(?:<[^>]+>)?[^>]*>\(/g, 'React.forwardRef(');
  
  // Remove React.createContext<Generic>
  content = content.replace(/React\.createContext<[^>]+>\(/g, 'React.createContext(');

  // Remove component prop types in function signature
  // e.g. ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => 
  content = content.replace(/}:\s*React\.[a-zA-Z]+(?:<[^>]+>)?(?:\s*&\s*[a-zA-Z<>]+)?\)/g, '})');
  content = content.replace(/}:\s*[a-zA-Z]+Props(?:<[^>]+>)?\)/g, '})');
  content = content.replace(/}:\s*(?:[a-zA-Z]+\.)?[a-zA-Z]+Props(?:\s*&\s*[^)]+)?\)/g, '})');
  
  // Fix specific occurrences
  content = content.replace(/:\s*React\.ComponentPropsWithoutRef<[^>]+>/g, '');
  content = content.replace(/:\s*React\.ComponentProps<[^>]+>/g, '');
  content = content.replace(/:\s*React\.HTMLAttributes<[^>]+>/g, '');
  content = content.replace(/:\s*React\.ButtonHTMLAttributes<[^>]+>/g, '');
  content = content.replace(/:\s*VariantProps<[^>]+>/g, '');
  content = content.replace(/:\s*ControllerProps<[^>]+>/g, '');
  content = content.replace(/:\s*boolean\s*=/g, ' =');
  content = content.replace(/:\s*string\s*=/g, ' =');

  content = content.replace(/as React\.CSSProperties/g, '');

  const newPath = filePath.replace(/\.tsx$/, '.jsx');
  fs.writeFileSync(newPath, content, 'utf8');
  console.log(`Converted ${path.basename(filePath)} -> ${path.basename(newPath)}`);
  fs.unlinkSync(filePath); // Delete old file
}

const files = fs.readdirSync(uiDir).filter(f => f.endsWith('.tsx'));
files.forEach(f => convertFile(path.join(uiDir, f)));
console.log('Done!');
