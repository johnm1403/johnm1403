import sharp from 'sharp';
import {writeFileSync} from 'node:fs';
const icons={
 linkedin:'<path fill="white" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.55 1.97 3.55 4.53v5.24Z"/>',
 instagram:'<g fill="none" stroke="white" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.5" cy="6.5" r="1.2" fill="white"/>',
 website:'<g fill="none" stroke="white" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M4.5 7.5h15M4.5 16.5h15"/></g>'
};
for (const [name,label,value,width,split] of [['linkedin','LINKEDIN','JOHNMARTINSOFT',220,93],['website','WEBSITE','MARTINSOFT.NET',215,88],['instagram','INSTAGRAM','MARTINSOFT',195,105]]) {
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width*2}" height="56" viewBox="0 0 ${width} 28"><defs><clipPath id="r"><rect width="${width}" height="28" rx="3"/></clipPath></defs><g clip-path="url(#r)"><path fill="#30363D" d="M0 0h${width}v28H0z"/><path fill="#1F6FEB" d="M${split} 0h${width-split}v28H${split}z"/></g><svg x="8" y="6" width="16" height="16" viewBox="0 0 24 24">${icons[name]}</svg><g fill="white" font-family="Verdana,Arial,sans-serif" font-size="9" font-weight="700" letter-spacing=".3"><text x="31" y="18">${label}</text><text x="${split+(width-split)/2}" y="18" text-anchor="middle">${value}</text></g></svg>`;
 writeFileSync(`assets/${name}.svg`,svg);
 await sharp(Buffer.from(svg)).png().toFile(`assets/${name}.png`);
}
for(const file of ['profile-header','swift-half-feature']) await sharp(`assets/${file}.png`).png({palette:true,quality:95}).toFile(`assets/${file}-optimized.png`);
