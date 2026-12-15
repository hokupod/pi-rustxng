import { homedir } from 'node:os';
import { join } from 'node:path';

export const VERSION = 'v0.40.1';
export const RELEASE_URL = `https://github.com/sahenjp/RustXNG/releases/download/${VERSION}`;

const artifact = (name, size, sha256) => Object.freeze({ name, size, sha256 });
export const TARGETS = Object.freeze({
  'darwin-arm64': artifact(
    'rustxng-v0.40.1-aarch64-apple-darwin',
    33137824,
    '1f22d09c1b03121041d82c36dab53ecaaf23bb93d4441b4484355bfe9515b1c5',
  ),
  'darwin-x64': artifact(
    'rustxng-v0.40.1-x86_64-apple-darwin',
    35468496,
    '0d4d25c34c244a378478bf02c00d30e2016a079e3c9ba5d2fe39d79c9ba86148',
  ),
  'linux-x64': artifact(
    'rustxng-v0.40.1-x86_64-unknown-linux-musl',
    38821720,
    'b9e2b579ca768758e711dc31e12861910f697ae03bf916823aba257f62dc91b4',
  ),
  'linux-arm64': artifact(
    'rustxng-v0.40.1-aarch64-unknown-linux-gnu',
    36910040,
    '2f19891b4f00ed73671cf6c4915c2568caecd0dad22dde3c0d51665d6bba1862',
  ),
  'win32-x64': artifact(
    'rustxng-v0.40.1-x86_64-pc-windows-msvc.exe',
    36182016,
    '2e0a7b8e8f87c126b8af0b26b731cc5852f8876ceb9faca707ca8a3532bde859',
  ),
});
export const LEGAL_FILES = Object.freeze([
  artifact('LICENSE', 34520, '57c8ff33c9c0cfc3ef00e650a1cc910d7ee479a8bc509f6c9209a7c2a11399d6'),
  artifact('NOTICE', 3286, 'bbf005170c1afbb378a2838780621032df4d2b25b3b1b9ae91115142958ad09b'),
]);

export function selectArtifact(platform = process.platform, arch = process.arch) {
  const selected = TARGETS[`${platform}-${arch}`];
  if (!selected) throw new Error(`Unsupported RustXNG target: ${platform}-${arch}`);
  return selected;
}

export function installDirectory(home = homedir()) {
  return join(home, '.local', 'share', 'pi-rustxng', VERSION);
}

export function binaryName(platform = process.platform) {
  return platform === 'win32' ? 'rustxng.exe' : 'rustxng';
}
