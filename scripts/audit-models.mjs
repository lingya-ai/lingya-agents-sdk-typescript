import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const modelDir = fileURLToPath(new URL('../src/models/', import.meta.url));
const violations = [];
const allowedDynamicFields = new Map([
  ["ConversationUserMessage.ts", ["metadata"]],
  ["GeneratePreSignedUrlInput.ts", ["metadata"]],
  ["ClientToolDefinitionInput.ts", ["inputSchema"]],
  ["ClientContextInput.ts", ["state"]],
  ["AiChatAwaitingClientActionBriefEvent.ts", ["arguments"]],
  ["ClientToolCallStatusOutput.ts", ["arguments"]],
  ["ClientToolResultInput.ts", ["output"]],
]);
for (const name of readdirSync(modelDir).filter((file) => file.endsWith('.ts'))) {
  const source = readFileSync(join(modelDir, name), 'utf8');
  const interfaceBlocks = source.match(/export interface [\s\S]*?\n}/g) ?? [];
  const exemptFields = allowedDynamicFields.get(name) ?? [];
  for (const block of interfaceBlocks) {
    let sanitized = block;
    for (const field of exemptFields) {
      sanitized = sanitized.replace(new RegExp(`^    ${field}[?:].*$`, 'gm'), "");
    }
    if (/\bany\b|Record\s*</.test(sanitized)) violations.push(name);
  }
}
if (violations.length > 0) throw new Error(`Dynamic public model fields: ${[...new Set(violations)].join(', ')}`);
console.log('TypeScript public model audit passed.');
