import { getDefaultCacheDir, getDefaultModelPath } from 'seeknetic-shot-detection/model-manager';

describe('model manager helpers', () => {
  test('uses env override for cache dir', () => {
    const previous = process.env['SEEKNETIC_SHOT_DETECTION_CACHE_DIR'];
    process.env['SEEKNETIC_SHOT_DETECTION_CACHE_DIR'] = '/tmp/seeknetic-shot-cache';

    expect(getDefaultCacheDir()).toBe('/tmp/seeknetic-shot-cache');
    expect(getDefaultModelPath()).toBe('/tmp/seeknetic-shot-cache/models/transnetv2_open_fp16.onnx');

    if (previous === undefined) {
      delete process.env['SEEKNETIC_SHOT_DETECTION_CACHE_DIR'];
    } else {
      process.env['SEEKNETIC_SHOT_DETECTION_CACHE_DIR'] = previous;
    }
  });
});
