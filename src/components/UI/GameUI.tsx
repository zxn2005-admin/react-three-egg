import { useEffect, useState } from "react";

interface GameUIProps {
	currentLevel: number;
	totalLevels: number;
	gameComplete?: boolean;
	onRestart?: () => void;
}

const GameUI = ({ currentLevel, totalLevels, gameComplete = false, onRestart }: GameUIProps) => {
	const [showHint, setShowHint] = useState(true);
	const [isPointerLocked, setIsPointerLocked] = useState(false);
	const [showLevelComplete, setShowLevelComplete] = useState(false);

	useEffect(() => {
		// 5秒后隐藏提示
		const timer = setTimeout(() => {
			setShowHint(false);
		}, 5000);

		const handlePointerLockChange = () => {
			setIsPointerLocked(document.pointerLockElement !== null);
		};

		const handleLevelChange = (evt: Event) => {
			const customEvt = evt as CustomEvent;
			const level = customEvt.detail.level;
			// 显示关卡完成动画
			if (level > 1) {
				setShowLevelComplete(true);
				setTimeout(() => setShowLevelComplete(false), 2000);
			}
		};

		document.addEventListener("pointerlockchange", handlePointerLockChange);
		window.addEventListener("game:level-changed", handleLevelChange);

		return () => {
			clearTimeout(timer);
			document.removeEventListener("pointerlockchange", handlePointerLockChange);
			window.removeEventListener("game:level-changed", handleLevelChange);
		};
	}, []);

	// 获取关卡名称
	const levelNames: Record<number, string> = {
		1: "森林小径",
		2: "紫色迷宫",
		3: "海洋跳跃",
		4: "移动平台",
	};

	// 游戏通关画面
	if (gameComplete) {
		return (
			<div className="game-ui">
				<div className="game-complete-overlay">
					<div className="game-complete-content">
						<div className="game-complete-icon">🏆</div>
						<div className="game-complete-title">恭喜通关!</div>
						<div className="game-complete-text">
							你已完成所有 {totalLevels} 个关卡!
						</div>
						<div className="game-complete-stars">
							⭐ ⭐ ⭐
						</div>
						<button className="restart-button" onClick={onRestart}>
							🔄 重新开始
						</button>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="game-ui">
			{/* 关卡显示 */}
			<div className="level-indicator">
				<div className="level-badge">
					<div className="level-number">关卡 {currentLevel}/{totalLevels}</div>
					<div className="level-name">{levelNames[currentLevel] || ""}</div>
				</div>
			</div>

			{/* 关卡完成提示 */}
			{showLevelComplete && (
				<div className="level-complete-overlay">
					<div className="level-complete-content">
						<div className="level-complete-icon">🎉</div>
						<div className="level-complete-text">关卡完成!</div>
						<div className="level-complete-subtext">进入下一关...</div>
					</div>
				</div>
			)}

			{/* 操作提示 */}
			{showHint && (
				<div className="controls-hint">
					<div className="hint-title">🎮 游戏操作</div>
					<div className="hint-item">
						<span className="key">WASD / ↑↓←→</span>
						<span>移动角色</span>
					</div>
					<div className="hint-item">
						<span className="key">空格</span>
						<span>跳跃</span>
					</div>
					<div className="hint-item">
						<span className="key">鼠标</span>
						<span>点击画面控制视角</span>
					</div>
					<div className="hint-item">
						<span className="key">滚轮</span>
						<span>缩放视角</span>
					</div>
					<div className="hint-item">
						<span className="key">ESC</span>
						<span>退出视角控制</span>
					</div>
				</div>
			)}

			{/* 鼠标锁定状态提示 */}
			{!isPointerLocked && !showHint && !showLevelComplete && (
				<div className="click-hint">
					<div className="click-hint-content">
						🖱️ 点击画面控制视角
					</div>
				</div>
			)}
		</div>
	);
};

export default GameUI;
