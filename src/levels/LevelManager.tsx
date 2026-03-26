import { useRef, useEffect, useCallback } from "react";
import { RigidBody, RapierRigidBody, vec3, CuboidCollider, BallCollider } from "@react-three/rapier";
import { Box, Sphere, Cylinder } from "@react-three/drei";
import * as THREE from "three";
import { levels, ObstacleConfig, PlatformConfig, DecorationConfig } from "./levelsData";

// 旋转障碍物组件
const RotatingObstacle = ({ config }: { config: ObstacleConfig }) => {
	const bodyRef = useRef<RapierRigidBody>(null);
	const angleRef = useRef(0);
	const isActive = useRef(true);

	useEffect(() => {
		isActive.current = true;
		const animate = () => {
			if (!isActive.current) return;
			angleRef.current += (config.speed || 2) * 0.02;
			if (bodyRef.current) {
				bodyRef.current.setNextKinematicRotation(
					new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, angleRef.current))
				);
			}
			requestAnimationFrame(animate);
		};
		const id = requestAnimationFrame(animate);
		return () => {
			isActive.current = false;
			cancelAnimationFrame(id);
		};
	}, [config.speed]);

	const size = config.size || [2, 0.5, 0.5];

	return (
		<RigidBody
			ref={bodyRef}
			type="kinematicPosition"
			position={config.position}
			colliders={false}
		>
			{/* 视觉模型 */}
			<Box args={size}>
				<meshStandardMaterial color={config.color || "#FF5722"} />
			</Box>
			{/* 物理碰撞体 */}
			<CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} />
		</RigidBody>
	);
};

// 弹跳障碍物组件
const BouncingObstacle = ({ config }: { config: ObstacleConfig }) => {
	const bodyRef = useRef<RapierRigidBody>(null);
	const timeRef = useRef(0);
	const isActive = useRef(true);

	useEffect(() => {
		isActive.current = true;
		const animate = () => {
			if (!isActive.current) return;
			timeRef.current += 0.05;
			if (bodyRef.current) {
				const y = config.position[1] + Math.sin(timeRef.current) * 1.5 + 1.5;
				bodyRef.current.setNextKinematicTranslation(
					vec3({ x: config.position[0], y, z: config.position[2] })
				);
			}
			requestAnimationFrame(animate);
		};
		const id = requestAnimationFrame(animate);
		return () => {
			isActive.current = false;
			cancelAnimationFrame(id);
		};
	}, [config.position]);

	const radius = config.size?.[0] || 1;

	return (
		<RigidBody
			ref={bodyRef}
			type="kinematicPosition"
			position={config.position}
			colliders={false}
		>
			<Sphere args={[radius]}>
				<meshStandardMaterial color={config.color || "#FF9800"} />
			</Sphere>
			<BallCollider args={[radius]} />
		</RigidBody>
	);
};

// 摆动障碍物组件
const SwingingObstacle = ({ config }: { config: ObstacleConfig }) => {
	const bodyRef = useRef<RapierRigidBody>(null);
	const angleRef = useRef(0);
	const isActive = useRef(true);

	useEffect(() => {
		isActive.current = true;
		const animate = () => {
			if (!isActive.current) return;
			angleRef.current += (config.speed || 2) * 0.02;
			if (bodyRef.current) {
				const x = config.position[0] + Math.sin(angleRef.current) * 3;
				bodyRef.current.setNextKinematicTranslation(
					vec3({ x, y: config.position[1], z: config.position[2] })
				);
			}
			requestAnimationFrame(animate);
		};
		const id = requestAnimationFrame(animate);
		return () => {
			isActive.current = false;
			cancelAnimationFrame(id);
		};
	}, [config.position, config.speed]);

	const size = config.size || [3, 0.3, 0.3];

	return (
		<RigidBody
			ref={bodyRef}
			type="kinematicPosition"
			position={config.position}
			colliders={false}
		>
			<Box args={size}>
				<meshStandardMaterial color={config.color || "#D32F2F"} />
			</Box>
			<CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} />
		</RigidBody>
	);
};

// 平台组件
const MovingPlatform = ({ config }: { config: PlatformConfig }) => {
	const bodyRef = useRef<RapierRigidBody>(null);

	return (
		<RigidBody
			ref={bodyRef}
			type="fixed"
			position={config.position}
			colliders={false}
		>
			<Box args={config.size}>
				<meshStandardMaterial color={config.color} />
			</Box>
			<CuboidCollider args={[config.size[0] / 2, config.size[1] / 2, config.size[2] / 2]} />
		</RigidBody>
	);
};

// 装饰组件
const Decoration = ({ config }: { config: DecorationConfig }) => {
	switch (config.type) {
		case "tree":
			return (
				<group position={config.position}>
					{/* 树干 */}
					<Cylinder args={[0.3, 0.4, 1.5]} position={[0, 0.75, 0]}>
						<meshStandardMaterial color="#8B4513" />
					</Cylinder>
					{/* 树冠 */}
					<Cylinder args={[1.5, 0.5, 2]} position={[0, 2.5, 0]}>
						<meshStandardMaterial color={config.color || "#228B22"} />
					</Cylinder>
				</group>
			);
		case "rock":
			return (
				<group position={config.position}>
					<Sphere args={[config.scale || 1]} scale={[1, 0.6, 1]}>
						<meshStandardMaterial color={config.color || "#808080"} />
					</Sphere>
				</group>
			);
		case "cloud":
			return (
				<group position={config.position}>
					<Sphere args={[config.scale || 1]} position={[0, 0, 0]}>
						<meshStandardMaterial color={config.color || "#FFFFFF"} transparent opacity={0.8} />
					</Sphere>
					<Sphere args={[(config.scale || 1) * 0.7]} position={[0.8, 0.2, 0]}>
						<meshStandardMaterial color={config.color || "#FFFFFF"} transparent opacity={0.8} />
					</Sphere>
					<Sphere args={[(config.scale || 1) * 0.7]} position={[-0.8, 0.2, 0]}>
						<meshStandardMaterial color={config.color || "#FFFFFF"} transparent opacity={0.8} />
					</Sphere>
				</group>
			);
		case "star":
			return (
				<group position={config.position}>
					<Sphere args={[config.scale || 1]} position={[0, 0, 0]}>
						<meshStandardMaterial color={config.color || "#FFD700"} emissive={config.color || "#FFD700"} emissiveIntensity={0.5} />
					</Sphere>
				</group>
			);
		default:
			return null;
	}
};

// 终点组件
const Goal = ({ position, onGoalReached }: { position: [number, number, number]; onGoalReached: () => void }) => {
	const bodyRef = useRef<RapierRigidBody>(null);
	const hasTriggered = useRef(false);

	const handleIntersection = useCallback((other: { rigidBody?: { userData?: { character?: boolean } } }) => {
		if (other.rigidBody?.userData?.character && !hasTriggered.current) {
			hasTriggered.current = true;
			onGoalReached();
			// 重置触发器，允许再次触发
			setTimeout(() => {
				hasTriggered.current = false;
			}, 1000);
		}
	}, [onGoalReached]);

	return (
		<RigidBody
			ref={bodyRef}
			type="fixed"
			position={position}
			colliders={false}
			sensor
			onIntersectionEnter={handleIntersection}
		>
			<Box args={[4, 0.2, 4]}>
				<meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} />
			</Box>
			{/* 增大碰撞检测区域 */}
			<CuboidCollider args={[2, 0.5, 2]} sensor />
		</RigidBody>
	);
};

export const LevelManager = ({ currentLevel, onLevelComplete }: { currentLevel: number; onLevelComplete: () => void }) => {
	const level = levels.find((l) => l.id === currentLevel);

	if (!level) return null;

	return (
		<group key={`level-${currentLevel}`}>
			{/* 渲染平台 */}
			{level.platforms.map((platform, index) => (
				<MovingPlatform key={`platform-${currentLevel}-${index}`} config={platform} />
			))}

			{/* 渲染障碍物 */}
			{level.obstacles?.map((obstacle, index) => {
				switch (obstacle.type) {
					case "rotating":
						return <RotatingObstacle key={`obstacle-${currentLevel}-${index}`} config={obstacle} />;
					case "bouncing":
						return <BouncingObstacle key={`obstacle-${currentLevel}-${index}`} config={obstacle} />;
					case "swinging":
						return <SwingingObstacle key={`obstacle-${currentLevel}-${index}`} config={obstacle} />;
					default:
						return null;
				}
			})}

			{/* 渲染装饰 */}
			{level.decorations?.map((decoration, index) => (
				<Decoration key={`decoration-${currentLevel}-${index}`} config={decoration} />
			))}

			{/* 渲染终点 */}
			<Goal key={`goal-${currentLevel}`} position={level.goalPoint} onGoalReached={onLevelComplete} />
		</group>
	);
};
