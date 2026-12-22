import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function wczytajGlb(url, {scale = 0.3, rotationX = Math.PI / 2} = {}) {
    return new Promise((resolve, reject) => {
        loader.load(
            url,
            (gltf) => {
                const model = gltf.scene;
                model.rotation.x = rotationX;
                model.scale.setScalar(scale);

                model.updateMatrixWorld(true);
                const box = new THREE.Box3().setFromObject(model);
                model.position.y -= box.min.y;

                resolve(model);
            },
            undefined,
            reject
        );
    });
}