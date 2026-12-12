// 3Dの描画領域。heroの上に重ねる前提で、背景透過・クリック透過にしている
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import HeroModel from "./HeroModel";
import "./hero3d.css";

function Hero3DCanvas() {
    return (
        // aria-hidden は装飾扱いにするため。スクリーンリーダーに読ませない
        <div className="hero-3d" aria-hidden="true">
            <Canvas
                // 高解像度ディスプレイは最大2倍まで。3倍にするとGPU負荷が跳ね上がる
                dpr={[1, 2]}
                camera={{ position: [5, 2, 1], fov: 42 }}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={2} color="#f3f3f3" />
                <directionalLight position={[2, 2, 6]} intensity={1.6} />

                {/* モデルの真下に柔らかい影。blurでにじませ、浮遊感を強調する */}
                {/* opacityは影の濃さ。0.4で控えめ、0.7でくっきり */}
                <ContactShadows
                    position={[0, -1, 0]}
                    opacity={0.3}
                    scale={8}
                    blur={2.5}
                    far={3}
                    color="#849bb4"
                />

                {/* GLBの読み込みが終わるまで描画を止める。fallback は null でOK */}
                <Suspense fallback={null}>
                    <HeroModel scale={2.4} />
                </Suspense>
            </Canvas>
        </div>
    );
}

export default Hero3DCanvas;
