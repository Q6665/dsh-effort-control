# 推理档位控制

给 Agent 一个工具 `set_reasoning_effort`，让它能读、也能改自己会话的推理档位。

## 为什么需要

推理档位是**会话级**的模型选择（`off / low / high / max`），默认 `high`。
DSH 界面里只能靠人点，Agent 自己没有改法——遇到「HIGH 太高烧钱」或
「HIGH 太低写不出深度」的项目时只能干等用户手动切。

这个插件把同一件事做成工具：直接追加一条 `model/selection` 会话事件，
下一次模型请求就按新档位跑，不重启、不改配置文件。

## 用法

```
set_reasoning_effort {}                       # 只读当前档位
set_reasoning_effort { level: "low" }         # 本会话降档
set_reasoning_effort { level: "max" }         # 本会话升到最高
set_reasoning_effort { level: "high", scope: "default" }  # 写成全局默认
```

## 档位怎么选

| 档位 | 适合 |
|---|---|
| off | 简单任务，不需要推理 |
| low | 常规、赶时间的任务 |
| high（默认） | 大多数任务的平衡点 |
| max | 最难的质量优先任务：深度推理、审计、长文写作 |

## 边界

- 改动是**会话内 durable 事件**，会写进会话日志；撤不回历史，但再调一次即恢复。
- `scope: "default"` 会同时影响之后的新会话和「未记录选择」的会话，用前想清楚。
- 只对当前模型（provider/model 不变）改档位，不换模型。
