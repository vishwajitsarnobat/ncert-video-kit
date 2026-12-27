# Notes on the pictures

- **Ira** is painted in six poses, all from one sheet. `cast.tsx` holds what was measured on the full-size pictures: `HEADS` (centre of the face, half its width, nose, lips, tilt) for `PaintedFace`, and `FOOT` (the pixel between her feet). Measure both again if the sheet is ever bought again.
- She never travels. She stands in her own small cabin on the outside of the lift and acts with poses, leaning and her face.
- **rooffront** was not bought. It is the front part of the `roof` painting (terrace, walls, trees, tables) with sky and sea cut away, so the whale can stand behind the terrace. It was made from `roof.jpg` and has its own entry in `data/art.json`. The `cut` step does not know it: after running `cut` again, put the picture and its entry back.
- Everything else is drawn in code in `cast.tsx`: panda, frogs, hens, elephant, ant, whale, lift, number wheel, flags, water splashes.
- `ride.tsx` decides who is in the lift at every moment. The wheel counts the same list, so the number and the guests cannot disagree. `node films/panda-lift/count-check.mjs` proves it on the drawn pictures.
