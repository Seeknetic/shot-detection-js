import { getDecodePlansFromCapabilities, parseFFmpegList, requiresHwdownload } from 'seeknetic-shot-detection/ffmpeg';

describe('ffmpeg helpers', () => {
  test('parses ffmpeg capability output', () => {
    expect(parseFFmpegList('Hardware acceleration methods:\nvaapi\ncuda\n')).toEqual(new Set(['vaapi', 'cuda']));
  });

  test('windows decode plans skip cuda and prefer native hardware', () => {
    const plans = getDecodePlansFromCapabilities(
      {
        hwaccels: new Set(['cuda', 'd3d12va', 'd3d11va', 'dxva2']),
        decoders: new Set(),
      },
      'win32',
    );

    expect(plans.map((plan) => plan.label)).toEqual([
      'd3d12va-hardware',
      'd3d11va-hardware',
      'dxva2-hardware',
      'software-fallback',
    ]);
  });

  test('videotoolbox does not require hwdownload', () => {
    expect(requiresHwdownload({ label: 'videotoolbox-hardware', inputOptions: [], usesHardwareDecode: true }, 'darwin')).toBe(false);
  });
});
