# snail-boat: final 4K film

"Why Does the Snail's Boat Keep Sinking?" (Class 4)

- Length: 126.000 s (2 min 6 s), 7560 frames
- Size: 211,443,202 bytes (211 MB), in 3 pieces
- Picture: 3840x2160, 60 frames a second, h264 High, yuv420p (bt709, limited range), crf 21, jpeg quality 90, scale 2
- Sound: AAC, 48 kHz stereo, copied from the film's mix without encoding again

Put the pieces together, inside `final/`:

    cat snail-boat.mp4.* > snail-boat.mp4
    sha256sum -c snail-boat.sha256

## Checks

| Check | Result |
|---|---|
| ffprobe: size, 60/1, h264, yuv420p, aac | as asked |
| Number of frames | 7560 = 126 x 60 |
| Frame times | even, no gaps |
| Full decode, picture and sound | no errors |
| Black frames | none in the whole film |
| 31 joints between the 4-second parts | no jump in brightness or movement |
| Sound compared with the original mix | identical |
| Faststart | yes, the index is before the data |
| Pieces joined again | same sha256 as the whole film |
| 8 frames looked at (7, 22, 36.5, 51, 64, 81, 97, 124.5 s) | complete and sharp |

Not checked: nobody watched the film in real time or listened to it; the checks above are measurements and still frames.

## Render

- 32 silent parts, joined without encoding again; four renderers side by side on 4 processor cores
- 20 min 11 s for the delivered film
- A first full render (19 min 55 s) came out as yuvj420p (full range), the default of the kit's settings. It was replaced by a second one with one added option, `colorSpace: 'bt709'`, to get real yuv420p. The film itself and the quality settings are unchanged.
