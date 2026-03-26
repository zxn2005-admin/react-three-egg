import { useThree } from "@react-three/fiber";
import {
  RapierRigidBody,
  useBeforePhysicsStep
} from "@react-three/rapier";
import { RefObject, useEffect, useRef, useCallback } from "react";

// 键盘映射
const KEY_MAP = {
  UP: ["ArrowUp", "w", "W"],
  DOWN: ["ArrowDown", "s", "S"],
  LEFT: ["ArrowLeft", "a", "A"],
  RIGHT: ["ArrowRight", "d", "D"],
  JUMP: [" "]
};

// 全局键盘状态，避免闭包问题
const globalKeysDown: Record<string, boolean> = {};

// 重置键盘状态的函数
export const resetKeyState = () => {
  Object.keys(globalKeysDown).forEach(key => {
    delete globalKeysDown[key];
  });
};

export const useCharacterController = (
  bodyRef: RefObject<RapierRigidBody>,
  {
    maxSpeed = 5,
    jumpForce = 10
  }: {
    maxSpeed: number;
    jumpForce?: number;
  }
) => {
  const { camera } = useThree();

  const characterState = useRef({
    grounded: false,
    velocity: { x: 0, y: 0, z: 0 },
    moving: false,
    jumping: false,
    inputX: 0,
    inputZ: 0
  }).current;

  const canJump = useRef(true);
  const coyoteTime = useRef(0);

  useEffect(() => {
    camera.near = 0.01;
    camera.far = 1000;
  }, [camera]);

  // 键盘事件监听 - 使用全局状态
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      globalKeysDown[event.key] = true;
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      globalKeysDown[event.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // 检查按键 - 直接访问全局状态
  const isPressed = useCallback((keys: string[]) => {
    return keys.some(key => globalKeysDown[key]);
  }, []);

  // 使用 useBeforePhysicsStep 在物理步骤之前更新
  useBeforePhysicsStep(() => {
    const body = bodyRef.current;
    if (!body) return;

    try {
      const linvel = body.linvel();
      const translation = body.translation();

      // 简化的地面检测 - 基于垂直速度
      // 如果垂直速度接近0且不在上升，认为在地面上
      const isGrounded = Math.abs(linvel.y) < 0.1 && translation.y > 0.5;
      
      // 土狼时间逻辑
      if (isGrounded) {
        coyoteTime.current = 0.15; // 150ms 土狼时间
      } else {
        coyoteTime.current = Math.max(0, coyoteTime.current - 1/60);
      }
      
      characterState.grounded = isGrounded || coyoteTime.current > 0;

      // 计算输入
      let inputX = 0;
      let inputZ = 0;

      if (isPressed(KEY_MAP.UP)) inputZ = -1;
      else if (isPressed(KEY_MAP.DOWN)) inputZ = 1;

      if (isPressed(KEY_MAP.LEFT)) inputX = -1;
      else if (isPressed(KEY_MAP.RIGHT)) inputX = 1;

      // 保存输入用于角色朝向
      characterState.inputX = inputX;
      characterState.inputZ = inputZ;

      // 归一化输入
      if (inputX !== 0 || inputZ !== 0) {
        const length = Math.sqrt(inputX * inputX + inputZ * inputZ);
        inputX /= length;
        inputZ /= length;
      }

      // 直接设置速度
      const targetVelX = inputX * maxSpeed;
      const targetVelZ = inputZ * maxSpeed;

      // 只有有输入时才更新速度，避免影响平台移动时的自然物理
      if (inputX !== 0 || inputZ !== 0) {
        body.setLinvel({ x: targetVelX, y: linvel.y, z: targetVelZ }, true);
      }

      // 跳跃 - 使用土狼时间允许更宽松的跳跃时机
      const jumpPressed = isPressed(KEY_MAP.JUMP);
      const canJumpNow = (isGrounded || coyoteTime.current > 0) && canJump.current && !characterState.jumping;
      
      if (jumpPressed && canJumpNow) {
        const currentVel = body.linvel();
        body.setLinvel({ x: currentVel.x, y: jumpForce, z: currentVel.z }, true);
        characterState.jumping = true;
        canJump.current = false;
        coyoteTime.current = 0;

        setTimeout(() => {
          characterState.jumping = false;
        }, 300);
      }

      if (!jumpPressed) {
        canJump.current = true;
      }

      // 更新状态
      const newLinvel = body.linvel();
      characterState.velocity = { x: newLinvel.x, y: newLinvel.y, z: newLinvel.z };
      characterState.moving = characterState.inputX !== 0 || characterState.inputZ !== 0;
    } catch (e) {
      // 忽略错误
    }
  });

  return characterState;
};
