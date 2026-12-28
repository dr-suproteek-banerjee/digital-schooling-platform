import {rm,mkdir,copyFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await mkdir('dist'); for(const f of ['index.html','styles.css','app.js','data.js','expansion.js','extras-data.js']) await copyFile(f,'dist/'+f); console.log('Static build created in dist/');
