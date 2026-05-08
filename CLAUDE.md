# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# AI智能耳机架构文档项目

## 项目概述

本项目为AI蓝牙智能耳机架构设计文档项目，基于BES2800+ISP硬件方案。

## 文档目录结构

```
carl_Wearable_architect_v8/
├── bg.md                    # 项目背景
├── yes.md                   # 需要做的功能
├── no.md                    # 禁止做的方向
├── audio.md                 # 语音模块架构
├── Local_Computing.md       # 端侧AI交互设计
├── Research_Direction.md   # 研究方向
├── Research_Health.md       # EEG/EMG健康检测算法
├── Research_Audio.md        # 语音说话人分离算法
├── Carl_Doc/                # 架构师思考文档
│   └── Requirement.md
├── PRD_Doc/                 # 产品定义文档
└── skills/                  # 项目技能配置
```

## 核心功能模块

1. **语音交互**: 远场/近场收音切换，支持Android App Setting控制
2. **端侧AI**: ASR(~0.2B) + Router(~0.2B) + SLM Qwen3.5(0.8B) + TTS(~0.2B)
3. **健康检测**: EEG/EMG情绪检测、工作负荷、睁眼闭眼、咬牙检测
4. **语音增强**: 说话人语音分离提取(参考USEF-TSE)

## 架构设计要求

- 所有计算在手机App端完成
- 语音指令响应<1秒
- NPU/GPU占用<30%
- 忽略方向: 头部姿势IMU、Camera、PPG

## 输出规范

- 文档用中文，10页以内
- 架构文档命名: 架构+日期.md
- 使用mermaid支持架构图
- 版本从V0.1开始
