import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

/**
 * Win32 Startup Warning Tests
 *
 * Verifies that OMC prints a clear warning when running on native Windows.
 *
 * Related: GitHub Issue #923
 */

describe('Win32 startup warning (#923)', () => {
  const originalPlatform = process.platform;
  let warnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    Object.defineProperty(process, 'platform', { value: originalPlatform });
    warnSpy.mockRestore();
    vi.resetModules();
  });

  it('should print warning on win32', async () => {
    Object.defineProperty(process, 'platform', { value: 'win32' });
    vi.resetModules();

    const { warnIfWin32 } = await import('../../platform/index.js');
    const result = warnIfWin32();

    expect(result).toBe(true);
    expect(warnSpy).toHaveBeenCalledTimes(1);

    const message = warnSpy.mock.calls[0][0] as string;
    expect(message).toContain('not supported on native Windows');
    expect(message).toContain('tmux');
    expect(message).toContain('WSL2');
    expect(message).toContain('will not be accepted');
  });

  it('should not print warning on linux', async () => {
    Object.defineProperty(process, 'platform', { value: 'linux' });
    vi.resetModules();

    const { warnIfWin32 } = await import('../../platform/index.js');
    const result = warnIfWin32();

    expect(result).toBe(false);
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('should not print warning on darwin', async () => {
    Object.defineProperty(process, 'platform', { value: 'darwin' });
    vi.resetModules();

    const { warnIfWin32 } = await import('../../platform/index.js');
    const result = warnIfWin32();

    expect(result).toBe(false);
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('should mention all supported platforms', async () => {
    Object.defineProperty(process, 'platform', { value: 'win32' });
    vi.resetModules();

    const { warnIfWin32 } = await import('../../platform/index.js');
    warnIfWin32();

    const message = warnSpy.mock.calls[0][0] as string;
    expect(message).toContain('Linux');
    expect(message).toContain('macOS');
    expect(message).toContain('WSL2');
  });
});
