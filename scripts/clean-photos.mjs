// Removes hidden metadata (GPS location, camera, date, etc.) from every picture
// in src/ and public/, and shrinks very large photos so the repository stays small.
//
//   npm run clean-photos        clean all pictures in place
//   node scripts/clean-photos.mjs --staged
//                               check only what is about to be committed (used by
//                               the git pre-commit hook); exits 1 if anything is unsafe
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOTS = ['src', 'public'];
const IMAGE = /\.(jpe?g|png|webp|avif|tiff?)$/i;
const UNSUPPORTED = /\.(heic|heif)$/i;
const MAX_SIDE = 2560;
const OUTPUT = {
	jpeg: { quality: 90, mozjpeg: true },
	png: { compressionLevel: 9 },
	webp: { quality: 90 },
	avif: { quality: 70 },
	tiff: { quality: 90 },
};

function walk(dir, out = []) {
	if (!fs.existsSync(dir)) return out;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			if (entry.name !== 'node_modules' && !entry.name.startsWith('.')) walk(p, out);
		} else out.push(p);
	}
	return out;
}

async function privateMetadata(buffer) {
	const m = await sharp(buffer).metadata();
	const found = [];
	if (m.exif) found.push('EXIF (may include GPS location)');
	if (m.xmp) found.push('XMP');
	if (m.iptc) found.push('IPTC');
	if (m.comments?.length) found.push('text comments');
	return { meta: m, found };
}

async function cleanAll() {
	let cleaned = 0;
	for (const file of ROOTS.flatMap((r) => walk(r))) {
		if (UNSUPPORTED.test(file)) {
			console.warn(`! ${file}: HEIC can't be used on the web. Export it as JPEG instead.`);
			continue;
		}
		if (!IMAGE.test(file)) continue;
		const input = fs.readFileSync(file);
		const { meta, found } = await privateMetadata(input);
		const tooBig = Math.max(meta.width ?? 0, meta.height ?? 0) > MAX_SIDE;
		if (!found.length && !tooBig) continue;
		const output = await sharp(input)
			.rotate() // apply the camera's orientation before the orientation tag is dropped
			.resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
			.toFormat(meta.format, OUTPUT[meta.format] ?? {})
			.toBuffer();
		fs.writeFileSync(file, output);
		cleaned++;
		const what = [found.length && `removed ${found.join(', ')}`, tooBig && `resized to ${MAX_SIDE}px`];
		console.log(`✓ ${file}: ${what.filter(Boolean).join('; ')}`);
	}
	console.log(cleaned ? `Cleaned ${cleaned} picture(s).` : 'All pictures are clean.');
}

async function checkStaged() {
	const staged = execFileSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'], {
		encoding: 'utf8',
	})
		.split('\0')
		.filter(Boolean);
	const problems = [];
	for (const file of staged) {
		if (UNSUPPORTED.test(file)) {
			problems.push(`${file}: HEIC file (export it as JPEG instead)`);
			continue;
		}
		if (!IMAGE.test(file)) continue;
		const blob = execFileSync('git', ['show', `:${file}`], { maxBuffer: 256 * 1024 * 1024 });
		const { found } = await privateMetadata(blob);
		if (found.length) problems.push(`${file}: ${found.join(', ')}`);
	}
	if (problems.length) {
		console.error('\nCommit stopped: these pictures still contain hidden metadata:\n');
		for (const p of problems) console.error(`  - ${p}`);
		console.error('\nRun "npm run clean-photos", then add the files again and commit.\n');
		process.exit(1);
	}
}

if (process.argv.includes('--staged')) await checkStaged();
else await cleanAll();
