import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { generate, projectStock } from '../model.mjs';

const data = generate();
const stock = {
  schema: 1,
  source: 'fictional-seed-8102025',
  products: [
    { id: 'feed', name: 'Dairy meal', unit: 'kg', bagKg: 70 },
    { id: 'bran', name: 'Bran', unit: 'kg', bagKg: 70 },
    { id: 'lick', name: 'Mineral lick', unit: 'kg', bagKg: 25 },
  ],
  events: [
    { id: 'open-feed', type: 'opening', product: 'feed', date: '2025-12-01', quantity: 700 },
    { id: 'open-bran', type: 'opening', product: 'bran', date: '2025-12-01', quantity: 0 },
    { id: 'deliver-feed', type: 'delivery', product: 'feed', date: '2025-12-03', quantity: 2, kgPerUnit: 70 },
    { id: 'issue-feed', type: 'issue', product: 'feed', date: '2025-12-04', quantity: 35 },
  ],
};
const balances = projectStock(stock.products, stock.events, '2025-12-01', '2025-12-31');
if (balances[0].balance !== 805 || balances[1].balance !== 0 || balances[2].balance !== null) {
  throw new Error('Fictional stock fixture does not reconcile.');
}

await mkdir('data', { recursive: true });
await writeFile('data/stock.json', JSON.stringify(stock));
const capabilities = JSON.parse(await readFile('capabilities.json', 'utf8'));
capabilities.edition = 'M10 showcase candidate';
capabilities.baseline = { privateRelease: 'M10', productionVersion: 12, commit: '28ec780' };
capabilities.implemented.push('stock opening counts', 'packaging weights', 'fictional feed issues', 'delivery receipts', 'stock balances and movement reports', 'pending versus recorded zero');
capabilities.publicFiles.push('data/stock.json');
capabilities.automation = {
  preparation: 'npm run prepare-showcase creates seeded private-only candidate data and checks its stock projection',
  publication: 'manual owner-approved Pages workflow dispatch',
  requiresFeatureAdaptation: true,
};
await writeFile('capabilities.json', JSON.stringify(capabilities, null, 2) + '\n');
console.log(JSON.stringify({ stockProducts: stock.products.length, fictionalEvents: stock.events.length, balances }));
