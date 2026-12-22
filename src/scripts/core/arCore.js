import * as THREE from 'three';
import {MindARThree} from 'mindar-image-three';

export function coreAR({container, imageTargetSrc, onTargetFound, onTargetLost}) {
    const mindarThree = new MindARThree({container, imageTargetSrc});
    const {renderer, scene, camera} = mindarThree;

    // podstawowe światła by obiekt na scenie nie był wyświetlany jako czarny
    scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.2));

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(1, 2, 2);
    scene.add(dirLight);

    const anchor = mindarThree.addAnchor(0);
    anchor.onTargetFound = () => onTargetFound?.();
    anchor.onTargetLost = () => onTargetLost?.();

    async function start() {
        await mindarThree.start();
        renderer.setAnimationLoop(() => {
            renderer.render(scene, camera);
        })
    }

    return { anchor, start };
}