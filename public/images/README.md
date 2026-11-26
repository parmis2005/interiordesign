# Original interior imagery

Created for this fictional studio using the built-in OpenAI image generation tool. No photographs were copied from the reference websites or Pinterest.

- `hero.webp`: warm minimalist living room; curved ivory sofa, olive chair, walnut joinery, travertine coffee table, late afternoon sunlight.
- `bedroom.webp`: serene bedroom; ivory upholstered bed, oatmeal linen, walnut paneling, olive chair, morning light.
- `dining.webp`: walnut dining table, curved cream chairs, paper pendant, travertine and sunlit plaster.
- `materials.webp`: designer worktable with travertine, walnut, boucle, linen, olive color swatch and floor plans.
- `detail.webp`: organically shaped mirror, walnut console, plaster niche, olive branches and warm lighting.

Art direction across all prompts: original photorealistic architectural editorial photography, warm natural materials, quiet European luxury, believable texture, no people, no logos or text. These images depict fictional concept interiors, not completed client projects.

`../video/hero.mp4` is a silent film made from these generated stills using smooth digital camera motion and dissolves. It is not live-action footage or generative video. Recreate it with `python3 scripts/render-film.py` from the repository root (FFmpeg required).

The film is rendered at 60 fps with a restrained 2% zoom, cosine easing and cubic subpixel sampling in 4:4:4 color. This avoids integer crop stepping and chroma jitter; browser-compatible 4:2:0 conversion happens after compositing. The opening and closing shot share the same framing and come to rest at the loop boundary.
