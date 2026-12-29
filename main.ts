import fs from 'node:fs';
const dir = '/input';
const file = fs.readdirSync(dir)[0];
const data = fs.readFileSync(dir + '/' + file);
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if ((c | 32) >= 97 && (c | 32) <= 122) data[i] = c ^ 32;
}
fs.writeFileSync('/output/' + file.slice(0, -3) + '.out', data);
