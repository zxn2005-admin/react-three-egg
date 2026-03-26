import { Sky, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import {Physics} from "@react-three/rapier";
import {Suspense, useState, useCallback, useMemo} from "react";
import "./styles.scss";
import Character from "@/components/Character/Character.tsx";
import Spinner from "@/components/Spinner/Spinner.tsx";
import { GameUI } from "@/components/UI";
import { LevelManager, levels } from "@/levels/index";
import { resetKeyState } from "@/components/Character/use-character.ts";

const Scene = ({
	currentLevel,
	onLevelComplete,
}: {
	currentLevel: number;
	onLevelComplete: () => void;
}) => {
	const level = useMemo(() => levels.find((l) => l.id === currentLevel) || levels[0], [currentLevel]);

	return (
		<group>
			<Character key={currentLevel} spawnPoint={level.spawnPoint} />
			<LevelManager
				currentLevel={currentLevel}
				onLevelComplete={onLevelComplete}
			/>
		</group>
	);
};

// 根据关卡类型渲染不同的天空
const LevelSky = ({ skyType }: { skyType: string }) => {
	switch (skyType) {
		case "day":
			return (
				<>
					<Sky
						sunPosition={[100, 50, 100]}
						rayleigh={0.5}
						turbidity={8}
						mieCoefficient={0.005}
						mieDirectionalG={0.8}
					/>
				</>
			);
		case "sunset":
			return (
				<>
					<Sky
						sunPosition={[0, 10, -100]}
						rayleigh={1}
						turbidity={10}
						mieCoefficient={0.01}
						mieDirectionalG={0.5}
					/>
				</>
			);
		case "night":
			return (
				<>
					<Sky
						sunPosition={[0, -10, 0]}
						rayleigh={2}
						turbidity={20}
						mieCoefficient={0.02}
						mieDirectionalG={0.8}
					/>
					<Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
				</>
			);
		case "space":
			return (
				<>
					<color attach="background" args={["#000000"]} />
					<Stars radius={200} depth={100} count={8000} factor={6} saturation={0} fade speed={0.5} />
				</>
			);
		default:
			return (
				<>
					<Sky
						sunPosition={[100, 20, 100]}
						rayleigh={0.5}
						turbidity={8}
						mieCoefficient={0.005}
						mieDirectionalG={0.8}
					/>
					<Environment preset="sunset" />
				</>
			);
	}
};

export default function App() {
	const [currentLevel, setCurrentLevel] = useState(1);
	const [gameComplete, setGameComplete] = useState(false);

	const handleLevelComplete = useCallback(() => {
		if (currentLevel < levels.length) {
			setCurrentLevel((prev) => prev + 1);
		} else {
			// 通关所有关卡
			setGameComplete(true);
		}
	}, [currentLevel]);

	const handleRestart = useCallback(() => {
		// 重置键盘状态，避免之前的按键状态影响新游戏
		resetKeyState();
		setCurrentLevel(1);
		setGameComplete(false);
	}, []);

	const currentLevelData = useMemo(() => {
		return levels.find((l) => l.id === currentLevel) || levels[0];
	}, [currentLevel]);

	return (
		<div className="App">
			<GameUI 
				currentLevel={currentLevel} 
				totalLevels={levels.length} 
				gameComplete={gameComplete}
				onRestart={handleRestart}
			/>
			{!gameComplete && (
				<Suspense fallback={<Spinner />}>
					<Canvas flat shadows dpr={1}>
						{/* 根据关卡设置不同的环境 */}
						<LevelSky skyType={currentLevelData.skyType} />

						{/* 全局光照 */}
						<ambientLight intensity={0.4} />

						{/* debug为调试模式，会显示模型线框 */}
						<Physics timeStep={"vary"} debug={false}>
							<Scene
								currentLevel={currentLevel}
								onLevelComplete={handleLevelComplete}
							/>
						</Physics>
					</Canvas>
				</Suspense>
			)}
		</div>
	);
}
