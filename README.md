# Seeknetic Shot Detection JS

Standalone Node.js package for shot boundary detection.

It takes a video file, runs TransNetV2-style ONNX inference on low-resolution RGB frames, and returns shot ranges with millisecond timestamps.

## What it does

- Probes the input video with `ffprobe`
- Extracts low-resolution frames with `ffmpeg`
- Runs sliding-window ONNX inference
- Finds shot boundaries
- Converts them into `{startMs, endMs}` shot segments

## Installation

```bash
npm install seeknetic-shot-detection
```

You also need:

- `ffmpeg`
- `ffprobe`

On first run, the package downloads the default model automatically:

- URL: `https://download.shotai.io/model/shot-detection/transnetv2_open_fp16.onnx`
- cache dir:
  - Linux/macOS: `~/.cache/seeknetic-shot-detection/models/`
  - Windows: `%LOCALAPPDATA%\\seeknetic-shot-detection\\models\\`

You can override the cache root with `SEEKNETIC_SHOT_DETECTION_CACHE_DIR`.

## Usage

```ts
import { ShotDetector } from 'seeknetic-shot-detection';

const detector = new ShotDetector();
const shots = await detector.detect('/path/to/video.mp4');

for (const shot of shots) {
  console.log(shot.startMs, shot.endMs);
}
```

## Advanced usage

```ts
import { detectShots } from 'seeknetic-shot-detection';

const shots = await detectShots({
  videoPath: '/path/to/video.mp4',
  threshold: 0.5,
  minShotDurationMs: 500,
});
```

## Custom model path

```ts
import { ShotDetector } from 'seeknetic-shot-detection';

const detector = new ShotDetector({
  modelPath: '/path/to/custom-transnetv2.onnx',
});
```

## Notes

- The package expects the ONNX model input to accept 100-frame windows at `48x27` RGB.
- `ffmpeg` decode is adaptive: it prefers system-native hardware decoding when available and falls back to software decoding automatically.
- CUDA is intentionally not part of the default decode plan.
- This package is Node.js only.
