"""Render the silent hero film from original generated photography.
Requires ffmpeg with libx264. No external stock footage or sound.
"""
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
FPS = 30
SHOTS = [('hero', 7, '1+0.055*on/209'), ('dining', 7, '1.06-0.05*on/209'), ('bedroom', 7, '1+0.05*on/209'), ('hero', 4, '1.045-0.045*on/119')]

def run(args):
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args], check=True)

with tempfile.TemporaryDirectory(prefix='interior-film-') as temp:
    clips = []
    for index, (name, seconds, zoom) in enumerate(SHOTS):
        output = str(Path(temp) / f'{index}.mp4')
        vf = f"scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,zoompan=z='{zoom}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={seconds * FPS}:s=1920x1080:fps={FPS},setsar=1,format=yuv420p"
        run(['-i', str(ROOT / 'public/images' / f'{name}.webp'), '-vf', vf, '-t', str(seconds), '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '20', '-threads', '2', output])
        clips.extend(['-i', output])
        print(f'Rendered {name}: {seconds}s', flush=True)
    graph = '[0:v][1:v]xfade=transition=fade:duration=1:offset=6[v01];[v01][2:v]xfade=transition=fade:duration=1:offset=12[v012];[v012][3:v]xfade=transition=fade:duration=1:offset=18,format=yuv420p[v]'
    run([*clips, '-filter_complex_threads', '1', '-filter_complex', graph, '-map', '[v]', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-threads', '2', '-movflags', '+faststart', str(ROOT / 'public/video/hero.mp4')])
    print('Created public/video/hero.mp4', flush=True)
