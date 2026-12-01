import ts from "typescript";
import { readFile, writeFile, readdir } from "node:fs/promises";
async function walk(dir) { const all=[]; for(const e of await readdir(dir,{withFileTypes:true})){const p=`${dir}/${e.name}`;if(e.isDirectory())all.push(...await walk(p));else if(p.endsWith('.tsx'))all.push(p);}return all; }
for(const path of [...await walk('app'),...await walk('src')]) {
  const source = ts.createSourceFile(path, await readFile(path,'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const icons = new Set(['Icon']);
  for(const statement of source.statements) if(ts.isImportDeclaration(statement) && statement.moduleSpecifier.text === 'lucide-react') for(const e of statement.importClause?.namedBindings?.elements ?? [])icons.add(e.name.text);
  const result = ts.transform(source,[context => root => {
    const visit = node => {
      if(ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
        const name=node.tagName.getText(source), attributes=[...node.attributes.properties];
        const has=key => attributes.some(a => ts.isJsxAttribute(a) && a.name.getText(source) === key);
        if(icons.has(name) && !has('aria-hidden') && !has('aria-label') && !has('role')) attributes.push(ts.factory.createJsxAttribute(ts.factory.createIdentifier('aria-hidden'),ts.factory.createStringLiteral('true')));
        if(['input','textarea','select'].includes(name) && !has('name')) {
          const wrapper=node.parent;
          const label=wrapper?.parent && ts.isJsxElement(wrapper.parent) && wrapper.parent.openingElement.tagName.getText(source)==='label' ? wrapper.parent : ts.isJsxElement(wrapper) && wrapper.openingElement.tagName.getText(source)==='label' ? wrapper : null;
          const raw=label?.children.find(c => ts.isJsxText(c) && c.text.trim() || ts.isJsxExpression(c) && c.expression && ts.isCallExpression(c.expression) && c.expression.expression.getText(source)==='t');
          const text=raw && ts.isJsxText(raw) ? raw.text.trim() : raw && ts.isJsxExpression(raw) && ts.isCallExpression(raw.expression) && ts.isStringLiteral(raw.expression.arguments[0]) ? raw.expression.arguments[0].text : name;
          const field=text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
          attributes.push(ts.factory.createJsxAttribute(ts.factory.createIdentifier('name'),ts.factory.createStringLiteral(field || name)));
        }
        const attrs=ts.factory.updateJsxAttributes(node.attributes,attributes);
        const updated=ts.isJsxSelfClosingElement(node) ? ts.factory.updateJsxSelfClosingElement(node,node.tagName,node.typeArguments,attrs) : ts.factory.updateJsxOpeningElement(node,node.tagName,node.typeArguments,attrs);
        return ts.visitEachChild(updated,visit,context);
      }
      return ts.visitEachChild(node,visit,context);
    }; return ts.visitNode(root,visit);
  }]);
  await writeFile(path,ts.createPrinter().printFile(result.transformed[0]));result.dispose();
}
