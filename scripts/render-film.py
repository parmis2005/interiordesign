"""Render a steady, silent hero film from the original interior imagery.

Requires FFmpeg with libx264. Only the final, successful render replaces the film.
Fractional perspective sampling avoids zoompan's integer crop/position jitter.
"""
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
FPS = 60
WIDTH, HEIGHT = 1920, 1080
# The final shot ends at exactly the opening shot's scale, with zero velocity.
SHOTS = [
    ('hero', 7, 1.005, 1.025),
    ('dining', 7, 1.025, 1.005),
    ('bedroom', 7, 1.005, 1.025),
    ('hero', 4, 1.015, 1.005),
]


def run(args):
    subprocess.run(
        ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args],
        check=True,
    )


def shot_filter(seconds, start_zoom, end_zoom):
    last_frame = seconds * FPS - 1
    # Cosine easing gently accelerates/decelerates, without any lateral panning.
    progress = f'(1-cos(PI*min(in/{last_frame},1)))/2'
    zoom = f'({start_zoom}+({end_zoom-start_zoom})*({progress}))'
    left, right = f'W/2-W/(2*{zoom})', f'W/2+W/(2*{zoom})'
    top, bottom = f'H/2-H/(2*{zoom})', f'H/2+H/(2*{zoom})'
    return (
        f'scale={WIDTH}:{HEIGHT}:force_original_aspect_ratio=increase:flags=lanczos,'
        f'crop={WIDTH}:{HEIGHT},setsar=1,format=yuv444p,'
        # All planes share full-resolution fractional coordinates. Conversion to
        # 4:2:0 happens only after movement and transitions, for browser playback.
        f"perspective=x0='{left}':y0='{top}':x1='{right}':y1='{top}':"
        f"x2='{left}':y2='{bottom}':x3='{right}':y3='{bottom}':"
        'sense=source:eval=frame:interpolation=cubic'
    )


def main():
    with tempfile.TemporaryDirectory(prefix='interior-film-') as temp:
        clips = []
        for index, (name, seconds, start_zoom, end_zoom) in enumerate(SHOTS):
            output = str(Path(temp) / f'{index}.mp4')
            run([
                '-loop', '1', '-framerate', str(FPS),
                '-i', str(ROOT / 'public/images' / f'{name}.webp'),
                '-vf', shot_filter(seconds, start_zoom, end_zoom),
                '-frames:v', str(seconds * FPS), '-an',
                '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '0',
                '-threads', '2', output,
            ])
            clips.extend(['-i', output])
            print(f'Rendered {name}: {seconds}s at {FPS} fps', flush=True)
        graph = (
            '[0:v][1:v]xfade=transition=fade:duration=1:offset=6[v01];'
            '[v01][2:v]xfade=transition=fade:duration=1:offset=12[v012];'
            '[v012][3:v]xfade=transition=fade:duration=1:offset=18,'
            'format=yuv420p[v]'
        )
        target = ROOT / 'public/video/hero.mp4'
        # Encode beside the target so the final replacement is atomic.
        pending = target.with_name('.hero-render.mp4')
        try:
            run([
                *clips, '-filter_complex_threads', '1',
                '-filter_complex', graph, '-map', '[v]', '-an',
                '-c:v', 'libx264', '-preset', 'slow', '-crf', '21',
                '-threads', '2', '-movflags', '+faststart', str(pending),
            ])
            pending.replace(target)
        finally:
            pending.unlink(missing_ok=True)
        print('Created public/video/hero.mp4', flush=True)


if __name__ == '__main__':
    main()
