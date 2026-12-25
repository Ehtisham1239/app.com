// Preserve published responsive URLs when superseded image derivatives are
// removed. Map URLs already have their own two historical redirect patterns.
const FILE = /^(\/images\/(?:learning|plates)\/)([a-z0-9-]+)-1200\.webp$/;

export function legacyImageRedirects(manifest) {
  const routes = new Map();
  for (const image of manifest) {
    const [, folder, current] = image.url.match(FILE) ?? [];
    if (!current) continue;
    for (const previous of image.previous_urls || []) {
      const [, oldFolder, old] = previous.match(FILE) ?? [];
      if (!old || old === current || old.startsWith('map-')) continue;
      const source = `${oldFolder}${old}-:width(400|800|1200).:format(webp|avif)`;
      routes.set(source, { source, destination: `${folder}${current}-:width.:format`, permanent: true });
    }
  }
  return [...routes.values()];
}
