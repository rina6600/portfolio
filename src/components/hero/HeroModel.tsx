// GLBを読み込み、回転と上下の浮遊を毎フレーム適用するコンポーネント
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";

// public/models に置いたファイル名と一致させる
// ベースパス対応: GitHub Pagesのサブパス(/portfolio/)でも正しいURLになる。
// BASE_URLはローカルでは"/"、公開では"/portfolio/"が入り、末尾に"/"付きなので連結だけ
const MODEL_URL = `${import.meta.env.BASE_URL}models/LP.glb`;

type HeroModelProps = {
    rotationSpeed?: number; // 1秒あたりの回転量（ラジアン）
    floatHeight?: number;   // 上下の振れ幅
    scale?: number;         // モデルの大きさ補正
};

function HeroModel({
    rotationSpeed = 0.20,
    floatHeight = 0.12,
    scale = 1,
}: HeroModelProps) {
    const groupRef = useRef<Group>(null);

    // 同じURLはdrei側でキャッシュされるため、再マウントでも再ダウンロードされない
    const { scene } = useGLTF(MODEL_URL);

    useFrame((state, delta) => {
        const group = groupRef.current;
        if (!group) return;

        // delta を掛けることでフレームレートに依存しない回転速度になる
        group.rotation.y += delta * rotationSpeed;

        // 経過時間から位置を計算するので、途中でリセットされず滑らかに繋がる
        group.position.y = Math.sin(state.clock.elapsedTime * 1.2) * floatHeight;
    });

    return (
        <group ref={groupRef} scale={scale}>
            <primitive object={scene} />
        </group>
    );
}

// 画面表示前に読み込みを開始して、表示時のカクつきを減らす
useGLTF.preload(MODEL_URL);

export default HeroModel;
