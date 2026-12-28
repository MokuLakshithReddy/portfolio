# 3D Anatomical Brain Asset Attribution

- **File:** `human-brain.glb`
- **Derived From:** FreeSurfer Desikan-Killiany pial cortical hemisphere surfaces (`lh.pial.DK.*`, `rh.pial.DK.*`), cerebellar cortex (`Left-Cerebellum-Cortex`, `Right-Cerebellum-Cortex`), and brainstem (`Brain-Stem`) distributed via [`digin1/brain-threejs`](https://github.com/digin1/brain-threejs) and originally sourced from [`brainder.org`](https://brainder.org) (Anderson M. Winkler).
- **License:** Creative Commons Attribution-ShareAlike 3.0 Unported (**CC BY-SA 3.0**), matching the upstream anatomical dataset terms.
- **Modifications Made:** Welded Desikan-Killiany cortical patches per hemisphere, spatially clustered/simplified vertex density for real-time 60 FPS WebGL rendering (`~20–40k` triangles), reoriented to canonical Y-up Three.js coordinates (`(x, z, -y)`), normalized to unit bounds, and baked discrete local gyral curvature into vertex colors (`COLOR_0`).
