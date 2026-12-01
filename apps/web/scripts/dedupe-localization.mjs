import ts from "typescript";
import { readFile, writeFile } from "node:fs/promises";
const path="../../packages/core/src/localization.ts";
const source=ts.createSourceFile(path,await readFile(path,'utf8'),ts.ScriptTarget.Latest,true);
const result=ts.transform(source,[context=>root=>{
  const visit=node=>{
    if(ts.isObjectLiteralExpression(node)){const keys=new Set();const props=node.properties.filter(p=>{if(!p.name)return true;const key=p.name.text??p.name.getText(source);if(keys.has(key))return false;keys.add(key);return true;});return ts.factory.updateObjectLiteralExpression(node,props);}
    return ts.visitEachChild(node,visit,context);
  };return ts.visitNode(root,visit);
}]);
await writeFile(path,ts.createPrinter().printFile(result.transformed[0]));result.dispose();
