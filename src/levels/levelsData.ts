// 关卡配置接口
interface LevelConfig {
	id: number;
	name: string;
	spawnPoint: [number, number, number];
	goalPoint: [number, number, number];
	obstacles: ObstacleConfig[];
	platforms: PlatformConfig[];
	decorations: DecorationConfig[];
	background: string;
	skyType: "day" | "sunset" | "night" | "space";
}

interface ObstacleConfig {
	type: "rotating" | "moving" | "swinging" | "bouncing";
	position: [number, number, number];
	size?: [number, number, number];
	color?: string;
	speed?: number;
}

interface PlatformConfig {
	position: [number, number, number];
	size: [number, number, number];
	color: string;
	type?: "static" | "moving" | "falling";
}

interface DecorationConfig {
	type: "tree" | "rock" | "cloud" | "star";
	position: [number, number, number];
	scale?: number;
	color?: string;
}

// 关卡数据 - 多样化设计
const levels: LevelConfig[] = [
	// 第一关 - 森林小径（简单直线）
	{
		id: 1,
		name: "森林小径",
		spawnPoint: [0, 3, 0],
		goalPoint: [0, 3, -40],
		background: "#87CEEB",
		skyType: "day",
		platforms: [
			{ position: [0, 0, 0], size: [8, 1, 10], color: "#4CAF50" },
			{ position: [0, 0, -8], size: [5, 1, 5], color: "#66BB6A" },
			{ position: [0, 0, -16], size: [5, 1, 5], color: "#4CAF50" },
			{ position: [0, 0, -24], size: [5, 1, 5], color: "#66BB6A" },
			{ position: [0, 0, -32], size: [5, 1, 5], color: "#4CAF50" },
			{ position: [0, 0, -40], size: [8, 1, 6], color: "#FFD700" },
		],
		obstacles: [
			{ type: "rotating", position: [0, 2, -12], size: [4, 0.5, 0.5], color: "#FF5722", speed: 2 },
		],
		decorations: [
			{ type: "tree", position: [6, 0, -4], scale: 1.5, color: "#228B22" },
			{ type: "tree", position: [-6, 0, -10], scale: 1.2, color: "#228B22" },
			{ type: "tree", position: [7, 0, -20], scale: 1.3, color: "#228B22" },
			{ type: "tree", position: [-7, 0, -28], scale: 1.4, color: "#228B22" },
			{ type: "cloud", position: [3, 8, -15], scale: 1, color: "#FFFFFF" },
			{ type: "cloud", position: [-4, 10, -28], scale: 1.2, color: "#FFFFFF" },
		],
	},
	// 第二关 - 紫色迷宫（之字形路径）
	{
		id: 2,
		name: "紫色迷宫",
		spawnPoint: [0, 3, 0],
		goalPoint: [0, 3, -48],
		background: "#9C27B0",
		skyType: "sunset",
		platforms: [
			{ position: [0, 0, 0], size: [6, 1, 8], color: "#7B1FA2" },
			{ position: [4, 0, -8], size: [5, 1, 4], color: "#8E24AA" },
			{ position: [-4, 0, -16], size: [5, 1, 4], color: "#7B1FA2" },
			{ position: [4, 0, -24], size: [5, 1, 4], color: "#8E24AA" },
			{ position: [-4, 0, -32], size: [5, 1, 4], color: "#7B1FA2" },
			{ position: [0, 0, -40], size: [5, 1, 5], color: "#8E24AA" },
			{ position: [0, 0, -48], size: [6, 1, 6], color: "#FFD700" },
		],
		obstacles: [
			{ type: "rotating", position: [0, 2, -4], size: [5, 0.5, 0.5], color: "#FF1744", speed: 3 },
			{ type: "rotating", position: [0, 2, -20], size: [5, 0.5, 0.5], color: "#FF1744", speed: -3 },
			{ type: "rotating", position: [0, 2, -36], size: [5, 0.5, 0.5], color: "#FF1744", speed: 4 },
		],
		decorations: [
			{ type: "star", position: [0, 5, -12], scale: 0.5, color: "#FFD700" },
			{ type: "star", position: [0, 5, -28], scale: 0.5, color: "#FFD700" },
			{ type: "star", position: [0, 5, -44], scale: 0.5, color: "#FFD700" },
			{ type: "cloud", position: [6, 8, -20], scale: 0.8, color: "#FFCCBC" },
		],
	},
	// 第三关 - 海洋跳跃（高低起伏）
	{
		id: 3,
		name: "海洋跳跃",
		spawnPoint: [0, 3, 0],
		goalPoint: [0, 5, -48],
		background: "#2196F3",
		skyType: "day",
		platforms: [
			{ position: [0, 0, 0], size: [6, 1, 8], color: "#1976D2" },
			{ position: [0, 1, -7], size: [4, 0.5, 4], color: "#42A5F5" },
			{ position: [0, 2, -14], size: [4, 0.5, 4], color: "#1976D2" },
			{ position: [0, 0.5, -21], size: [4, 0.5, 4], color: "#42A5F5" },
			{ position: [0, 3, -28], size: [3, 0.5, 3], color: "#1976D2" },
			{ position: [0, 4, -35], size: [3, 0.5, 3], color: "#42A5F5" },
			{ position: [0, 5, -42], size: [4, 0.5, 4], color: "#1976D2" },
			{ position: [0, 5, -48], size: [6, 1, 6], color: "#FFD700" },
		],
		obstacles: [
			{ type: "bouncing", position: [0, 2, -10], size: [1, 1, 1], color: "#FF9800" },
			{ type: "bouncing", position: [0, 1.5, -24], size: [1, 1, 1], color: "#FF9800" },
			{ type: "bouncing", position: [0, 4, -38], size: [1, 1, 1], color: "#FF9800" },
		],
		decorations: [
			{ type: "rock", position: [5, 0, -10], scale: 1, color: "#607D8B" },
			{ type: "rock", position: [-5, 0, -25], scale: 1.2, color: "#607D8B" },
			{ type: "rock", position: [5, 0, -40], scale: 0.8, color: "#607D8B" },
			{ type: "cloud", position: [0, 10, -24], scale: 1.5, color: "#E3F2FD" },
		],
	},
	// 第四关 - 移动平台挑战
	{
		id: 4,
		name: "移动平台",
		spawnPoint: [0, 3, 0],
		goalPoint: [0, 3, -48],
		background: "#FF9800",
		skyType: "sunset",
		platforms: [
			{ position: [0, 0, 0], size: [6, 1, 8], color: "#E65100" },
			{ position: [0, 0, -8], size: [4, 1, 4], color: "#F57C00" },
			{ position: [0, 0, -16], size: [3, 0.5, 3], color: "#FF9800", type: "moving" },
			{ position: [0, 0, -24], size: [4, 1, 4], color: "#F57C00" },
			{ position: [0, 0, -32], size: [3, 0.5, 3], color: "#FF9800", type: "moving" },
			{ position: [0, 0, -40], size: [4, 1, 4], color: "#F57C00" },
			{ position: [0, 0, -48], size: [6, 1, 6], color: "#FFD700" },
		],
		obstacles: [
			{ type: "swinging", position: [0, 2, -12], size: [4, 0.3, 0.3], color: "#D32F2F", speed: 2 },
			{ type: "swinging", position: [0, 2, -28], size: [4, 0.3, 0.3], color: "#D32F2F", speed: -2 },
			{ type: "swinging", position: [0, 2, -44], size: [4, 0.3, 0.3], color: "#D32F2F", speed: 3 },
		],
		decorations: [
			{ type: "star", position: [3, 5, -16], scale: 0.6, color: "#FFD700" },
			{ type: "star", position: [-3, 5, -32], scale: 0.6, color: "#FFD700" },
			{ type: "cloud", position: [5, 8, -20], scale: 1, color: "#FFE0B2" },
		],
	},
	// 第五关 - 夜空之城（高空+分叉）- 已禁用
	/*
	{
		id: 5,
		name: "夜空之城",
		spawnPoint: [0, 3, 0],
		goalPoint: [0, 12, -56],
		background: "#1A237E",
		skyType: "night",
		platforms: [
			{ position: [0, 0, 0], size: [6, 1, 8], color: "#3949AB" },
			// 左分支
			{ position: [-4, 2, -8], size: [3, 0.5, 3], color: "#5C6BC0" },
			{ position: [-3, 4, -16], size: [3, 0.5, 3], color: "#7986CB" },
			// 右分支
			{ position: [4, 2, -8], size: [3, 0.5, 3], color: "#5C6BC0" },
			{ position: [3, 4, -16], size: [3, 0.5, 3], color: "#7986CB" },
			// 汇合
			{ position: [0, 6, -24], size: [4, 0.5, 4], color: "#9FA8DA" },
			{ position: [0, 8, -32], size: [3, 0.5, 3], color: "#7986CB" },
			{ position: [0, 10, -40], size: [3, 0.5, 3], color: "#9FA8DA" },
			{ position: [0, 12, -48], size: [3, 0.5, 3], color: "#7986CB" },
			{ position: [0, 12, -56], size: [6, 1, 6], color: "#FFD700" },
		],
		obstacles: [
			{ type: "rotating", position: [0, 3, -4], size: [5, 0.5, 0.5], color: "#E74C3C", speed: 4 },
			{ type: "rotating", position: [-4, 4, -12], size: [3, 0.5, 0.5], color: "#E74C3C", speed: -4 },
			{ type: "rotating", position: [4, 4, -12], size: [3, 0.5, 0.5], color: "#E74C3C", speed: 4 },
			{ type: "bouncing", position: [0, 8, -28], size: [1.5, 1.5, 1.5], color: "#F39C12" },
			{ type: "bouncing", position: [-1.5, 13, -52], size: [1, 1, 1], color: "#F39C12" },
			{ type: "bouncing", position: [1.5, 13, -52], size: [1, 1, 1], color: "#F39C12" },
		],
		decorations: [
			{ type: "star", position: [0, 8, -8], scale: 1, color: "#FFD700" },
			{ type: "star", position: [0, 10, -20], scale: 1, color: "#FFD700" },
			{ type: "star", position: [0, 14, -40], scale: 1.2, color: "#FFD700" },
			{ type: "star", position: [0, 18, -56], scale: 1.5, color: "#FFD700" },
		],
	},
	*/
	// 第六关 - 终极挑战（综合所有元素）- 已禁用
	/*
	{
		id: 6,
		name: "终极挑战",
		spawnPoint: [0, 3, 0],
		goalPoint: [0, 15, -72],
		background: "#000000",
		skyType: "space",
		platforms: [
			{ position: [0, 0, 0], size: [5, 1, 6], color: "#424242" },
			// 第一段 - 旋转障碍
			{ position: [0, 0, -8], size: [3, 0.5, 3], color: "#616161" },
			{ position: [0, 0, -16], size: [3, 0.5, 3], color: "#757575" },
			// 第二段 - 高低跳跃
			{ position: [0, 2, -24], size: [3, 0.5, 3], color: "#616161" },
			{ position: [0, 4, -32], size: [3, 0.5, 3], color: "#757575" },
			// 第三段 - 移动平台
			{ position: [0, 4, -40], size: [2.5, 0.5, 2.5], color: "#616161", type: "moving" },
			{ position: [0, 6, -48], size: [2.5, 0.5, 2.5], color: "#757575" },
			{ position: [0, 8, -56], size: [2.5, 0.5, 2.5], color: "#616161", type: "moving" },
			// 终点
			{ position: [0, 10, -64], size: [3, 0.5, 3], color: "#757575" },
			{ position: [0, 15, -72], size: [5, 1, 5], color: "#FFD700" },
		],
		obstacles: [
			{ type: "rotating", position: [0, 2, -12], size: [4, 0.5, 0.5], color: "#FF1744", speed: 5 },
			{ type: "rotating", position: [0, 2, -20], size: [4, 0.5, 0.5], color: "#FF1744", speed: -5 },
			{ type: "swinging", position: [0, 5, -28], size: [3, 0.3, 0.3], color: "#D32F2F", speed: 3 },
			{ type: "swinging", position: [0, 7, -36], size: [3, 0.3, 0.3], color: "#D32F2F", speed: -3 },
			{ type: "bouncing", position: [0, 7, -44], size: [1.5, 1.5, 1.5], color: "#FF9800" },
			{ type: "bouncing", position: [0, 11, -68], size: [2, 2, 2], color: "#FF9800" },
		],
		decorations: [
			{ type: "star", position: [3, 8, -16], scale: 1, color: "#FFD700" },
			{ type: "star", position: [-3, 10, -32], scale: 1, color: "#FFD700" },
			{ type: "star", position: [3, 12, -48], scale: 1, color: "#FFD700" },
			{ type: "star", position: [0, 20, -72], scale: 2, color: "#FFD700" },
		],
	},
	*/
];

export { levels };
export type { LevelConfig, ObstacleConfig, PlatformConfig, DecorationConfig };
