import { homedir } from 'node:os';
import { join } from 'node:path';

export const VERSION = 'v1.6.0';
export const RELEASE_URL = `https://github.com/RustXNG/RustXNG/releases/download/${VERSION}`;

const artifact = (name, size, sha256) => Object.freeze({ name, size, sha256 });
export const TARGETS = Object.freeze({
  'darwin-arm64': artifact(
    'rustxng-v1.6.0-aarch64-apple-darwin',
    29673632,
    '4b0f373e94e8e262f8bf8f7ea281cb5c1498f2a4bd50e41ddb2df16aefed2dc9',
  ),
  'darwin-x64': artifact(
    'rustxng-v1.6.0-x86_64-apple-darwin',
    31723768,
    '374b88af972bc581ff945bdfe0eac7a90ace4fddfef008535399401c82cf2b75',
  ),
  'linux-x64': artifact(
    'rustxng-v1.6.0-x86_64-unknown-linux-musl',
    34487560,
    'd6b0456625faf2eef56cadfb058b2077ed45f5380bf5ced8511e8c62bad38798',
  ),
  'linux-arm64': artifact(
    'rustxng-v1.6.0-aarch64-unknown-linux-gnu',
    32958368,
    'ae70b63eb8e697c075c88e6fe31a75faf7da7afd327cf73a3c639e95d253af9e',
  ),
  'win32-x64': artifact(
    'rustxng-v1.6.0-x86_64-pc-windows-msvc.exe',
    31970304,
    'b47f6cd6950b0a3dbfecfdc64f10c161d64f67ea3c8987c1c387e2ed7b3f2f2e',
  ),
});
export const LEGAL_FILES = Object.freeze([
  artifact('LICENSE', 34520, '57c8ff33c9c0cfc3ef00e650a1cc910d7ee479a8bc509f6c9209a7c2a11399d6'),
  artifact('NOTICE', 3410, 'e88dc91c54fff9b6294016b43b8454ccf6b09cf57a669a15bda056b76eeacd35'),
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
