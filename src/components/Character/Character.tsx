import {useCallback, useEffect, useRef, useState} from "react";
import {CapsuleCollider, RapierRigidBody, RigidBody, useAfterPhysicsStep, vec3} from "@react-three/rapier";
import {DirectionalLight, Mesh, Object3D, Vector3} from "three";
import {useThree} from "@react-three/fiber";
import {Capsule} from "@react-three/drei";
import {CharacterModel} from "./CharacterModel.tsx";
import {useCharacterController} from "@/components/Character/use-character.ts";

interface CharacterProps {
	spawnPoint?: [number, number, number];
}

const Character = ({ spawnPoint = [0, 3, 0] }: CharacterProps) => {
	const body = useRef<RapierRigidBody>(null);
	const state = useCharacterController(body, {
		maxSpeed: 5
	});

	const capsule = useRef<Mesh>();

	const { camera, gl } = useThree();
	const cameraTarget = useRef<Object3D>();

	// 鼠标视角控制状态
	const [isPointerLocked, setIsPointerLocked] = useState(false);
	const cameraAngle = useRef({ x: 0, y: 0 });
	const cameraDistance = useRef(8);
	const cameraHeight = useRef(5);
	const mouseSensitivity = 0.0012; // 降低灵敏度

	const resetCharacter = useCallback(() => {
		if (body.current) {
			body.current.setLinvel(vec3());
			body.current.setTranslation(vec3({ x: spawnPoint[0], y: spawnPoint[1], z: spawnPoint[2] }));
		}
	}, [spawnPoint]);

	// 初始化位置
	useEffect(() => {
		if (body.current) {
			body.current.setTranslation(vec3({ x: spawnPoint[0], y: spawnPoint[1], z: spawnPoint[2] }));
		}
	}, [spawnPoint]);

	useEffect(() => {
		camera.far = 100000;
	}, [camera]);

	useEffect(() => {
		const handleGoal = (evt) => {
			if (evt.detail?.rigidBody?.userData?.character) {
				resetCharacter();
			}
		};
		window.addEventListener("game:goal-entered", handleGoal);

		return () => {
			window.removeEventListener("game:goal-entered", handleGoal);
		};
	}, [resetCharacter]);

	// 鼠标视角控制
	useEffect(() => {
		const canvas = gl.domElement;

		const handleMouseMove = (event: MouseEvent) => {
			if (!isPointerLocked) return;

			// 水平旋转 (Y轴) - 左右移动
			cameraAngle.current.y -= event.movementX * mouseSensitivity;
			// 垂直旋转 (X轴) - 上下移动（反转：向上看时x增加）
			cameraAngle.current.x += event.movementY * mouseSensitivity;
			// 限制垂直角度防止翻转 (-60度到+30度)
			cameraAngle.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 6, cameraAngle.current.x));
		};

		const handleWheel = (event: WheelEvent) => {
			event.preventDefault();
			// 滚轮缩放
			cameraDistance.current += event.deltaY * 0.01;
			cameraDistance.current = Math.max(3, Math.min(15, cameraDistance.current));
		};

		const handlePointerLockChange = () => {
			setIsPointerLocked(document.pointerLockElement === canvas);
		};

		const handleClick = () => {
			if (!isPointerLocked) {
				canvas.requestPointerLock();
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			// 按ESC退出鼠标锁定
			if (event.key === "Escape") {
				document.exitPointerLock();
			}
		};

		document.addEventListener("mousemove", handleMouseMove);
		document.addEventListener("pointerlockchange", handlePointerLockChange);
		canvas.addEventListener("click", handleClick);
		canvas.addEventListener("wheel", handleWheel, { passive: false });
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("mousemove", handleMouseMove);
			document.removeEventListener("pointerlockchange", handlePointerLockChange);
			canvas.removeEventListener("click", handleClick);
			canvas.removeEventListener("wheel", handleWheel);
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [gl, isPointerLocked]);

	const light = useRef<DirectionalLight>(null);
	const shadowTarget = useRef<Object3D>();

	useAfterPhysicsStep(() => {
		try {
			if (!capsule.current || !body.current) return;

			const pos = vec3(capsule.current.getWorldPosition(new Vector3()));

			// 计算相机位置（基于球坐标）
			const distance = cameraDistance.current;
			const angleX = cameraAngle.current.x;
			const angleY = cameraAngle.current.y;

			const cameraOffset = new Vector3(
				Math.sin(angleY) * Math.cos(angleX) * distance,
				Math.sin(angleX) * distance + cameraHeight.current,
				Math.cos(angleY) * Math.cos(angleX) * distance
			);

			const targetCameraPos = pos.clone().add(cameraOffset);
			camera.position.lerp(targetCameraPos, 0.1);

			if (cameraTarget.current) {
				cameraTarget.current.position.lerp(pos, 0.1);
				camera.lookAt(cameraTarget.current.position);
			}

			if (shadowTarget.current) {
				shadowTarget.current.position.copy(pos);
			}

			if (light.current) {
				light.current.position.copy(pos.clone().add(new Vector3(-20, 20, -20)));
				light.current.target = shadowTarget.current;
			}

			// 掉落检测 - 当角色掉落到出生点下方一定距离时重置
			// 使用出生点Y坐标作为参考，确保不同高度的关卡都能正确检测
			const fallThreshold = spawnPoint[1] - 10;
			if (body.current.translation().y < fallThreshold) {
				resetCharacter();
			}
		} catch (err) {
			// 静默处理错误
		}
	});

	return (
		<>
			<object3D ref={cameraTarget} />
			<object3D ref={shadowTarget} />
			<directionalLight
				ref={light}
				castShadow
				intensity={0.5}
				shadow-camera-top={50}
				shadow-camera-left={-50}
				shadow-camera-right={50}
				shadow-camera-bottom={-50}
				shadow-camera-size={2048}
				shadow-bias={-0.001}
			/>
			<RigidBody
				type="dynamic"
				colliders={false}
				ref={body}
				position={spawnPoint}
				userData={{
					character: true
				}}
				lockRotations={true}
				mass={1}
				gravityScale={1}
				linearDamping={0.5}
				angularDamping={0.5}
			>
				<CharacterModel state={state} />
				<Capsule ref={capsule} visible={false} args={[0.5, 2]} position={[0, 1, 0]} />
				<CapsuleCollider args={[0.5, 1]} position={[0, 1, 0]} />
			</RigidBody>
		</>
	);
};

export default Character;
