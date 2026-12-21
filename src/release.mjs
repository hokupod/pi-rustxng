import { homedir } from 'node:os';
import { join } from 'node:path';

export const VERSION = 'v1.0.2';
export const RELEASE_URL = `https://github.com/RustXNG/RustXNG/releases/download/${VERSION}`;

const artifact = (name, size, sha256) => Object.freeze({ name, size, sha256 });
export const TARGETS = Object.freeze({
  'darwin-arm64': artifact(
    'rustxng-v1.0.2-aarch64-apple-darwin',
    27335024,
    '4603e965bc328e02daccf1f852a480498cbd74ad12fd72dd1d646ad191d7f701',
  ),
  'darwin-x64': artifact(
    'rustxng-v1.0.2-x86_64-apple-darwin',
    29295968,
    'bc8a9c709d09ecfd60be821595f4b7d195a85076decb685702d15f1694b115c4',
  ),
  'linux-x64': artifact(
    'rustxng-v1.0.2-x86_64-unknown-linux-musl',
    31998432,
    'f57db0b1dfee308d99eeca47c4cbc017e9e065e1c1cc6a88a9f68331d2bf1e3c',
  ),
  'linux-arm64': artifact(
    'rustxng-v1.0.2-aarch64-unknown-linux-gnu',
    30484952,
    '97ff16bba7e823a37b0eb8b0f6d8a8ad1a55df26069d72708250e36adbd25b6b',
  ),
  'win32-x64': artifact(
    'rustxng-v1.0.2-x86_64-pc-windows-msvc.exe',
    29623296,
    '05ce7b9a318a0d57321971ab103da0f186f894fcbd91c4d1fc4253852c33da9b',
  ),
});
export const LEGAL_FILES = Object.freeze([
  artifact('LICENSE', 34520, '57c8ff33c9c0cfc3ef00e650a1cc910d7ee479a8bc509f6c9209a7c2a11399d6'),
  artifact('NOTICE', 3251, 'b12b4897b53cdc5e8a47a95fe99528e02f37afa9af1c43052b1ef62ada98637a'),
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
