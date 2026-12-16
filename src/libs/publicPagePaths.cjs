const fs = require('node:fs');
const path = require('node:path');

// Blog and case study parameters come from their publishing catalogues.
function publicPagePaths(directory = path.join(process.cwd(), 'src', 'app'), pathname = '') {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const paths = [];
  if (entries.some(entry => entry.isFile() && /^page\.(js|jsx|ts|tsx)$/.test(entry.name))) {
    paths.push(pathname || '/');
  }

  for (const entry of entries) {
    if (!entry.isDirectory() || /^[_@.\[]/.test(entry.name) || entry.name === 'api') continue;
    const child = /^\([^()]+\)$/.test(entry.name) ? pathname : pathname + '/' + entry.name;
    paths.push(...publicPagePaths(path.join(directory, entry.name), child));
  }
  return paths;
}

module.exports = publicPagePaths;
