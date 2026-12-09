import { parse, parseFragment, serialize } from '../dist/index.js';
const cases = [
  ["edge", "frag", "<div> a </div>"],
  ["pre", "frag", "<pre> a\n b</pre>"],
  ["mid", "frag", "<div>a  b</div>"],
];
for (const [name, mode, html] of cases) {
  const tree = mode === 'doc' ? parse(html) : parseFragment(html);
  console.log(name, JSON.stringify(serialize(tree)));
}
