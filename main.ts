import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { env, exit } from 'node:process';

function main() {
  const botDir = env.MAKEFUN_BOT_DIR || '/bot';
  const outputDir = env.MAKEFUN_OUTPUT_DIR || '/output';

  const inputPath = join(botDir, 'POSTS.json');
  const outputPath = join(outputDir, 'POSTS.json');

  let content: string;
  try {
    content = readFileSync(inputPath, 'utf-8');
  } catch (err) {
    console.error(`Error: Could not read ${inputPath}`);
    exit(1);
  }

  let data: any;
  try {
    data = JSON.parse(content);
  } catch (err) {
    console.error('Error: POSTS.json is not valid JSON');
    exit(1);
  }

  // Validation: must be an object (not an array)
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    console.error('Error: POSTS.json must be a JSON object');
    exit(1);
  }

  // Validation: "posts" must be an array of 1 to 4 strings
  if (!Array.isArray(data.posts)) {
    console.error('Error: "posts" key must be an array');
    exit(1);
  }

  if (data.posts.length < 1 || data.posts.length > 4) {
    console.error('Error: "posts" array must have 1 to 4 entries');
    exit(1);
  }

  // Validation: each string must match https://x.com/<handle>/status/<digits>
  // and must not be a duplicate.
  const urlRegex = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
  const seen = new Set<string>();

  for (const post of data.posts) {
    if (typeof post !== 'string' || !urlRegex.test(post)) {
      console.error(`Error: Invalid post URL format: ${post}`);
      exit(1);
    }
    if (seen.has(post)) {
      console.error(`Error: Duplicate post address: ${post}`);
      exit(1);
    }
    seen.add(post);
  }

  // Success: Copy the file
  try {
    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true });
    }
    writeFileSync(outputPath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(`Error: Could not write to ${outputPath}`);
    exit(1);
  }

  console.log(`Validated ${data.posts.length} posts:`);
  for (const post of data.posts) {
    console.log(`- ${post}`);
  }
  console.log(`File copied to ${outputPath}`);
  exit(0);
}

main();
