import { coreAR } from "./core/arCore.js";
import { wczytajGlb } from "./core/assetManager.js";

const ar = coreAR({
    container: document.body,
    imageTargetSrc: './assets/targets.mind',
    onTargetFound: () => console.log('Logo wykryte'),
    onTargetLost: () => console.log('Logo utracone'),
});

await ar.start();

try {
    const model = await wczytajGlb('./assets/kubek_blender.glb', {scale: 0.3});
    ar.anchor.group.add(model);
    console.log("Model dodany do sceny");
} catch (err) {
    console.error("Błąd ładowania .glb", err);
}