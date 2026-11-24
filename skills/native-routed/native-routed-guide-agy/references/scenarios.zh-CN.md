# 使用场景

## 该用哪个技能

| 你手上有 | 用 | 会发生什么 |
| --- | --- | --- |
| 一个任务、问题或粗略想法，还没有方案 | `/native-routed-agy <任务>` | 主会话根据 worker 的探索结果定方案，再派发实现和审查 |
| 已经定好的方案、一份 spec 或一张票据 | `/native-implement-routed-agy <方案或票据>` | 先写测试、审查、提交，worker 实现，只读 reviewer 审查 |
| 拆成票据、带阻塞关系的 spec | `/native-implement-spec-routed-agy <spec>` | 就绪的票据在各自的共享工作区里并行实现，合到一条集成分支，最后统一审查 |
| 同时跑着好几个 routed 会话，记不住各自进展 | `/native-watch-agy start` | 用 `schedule` 定时只读巡检已登记的运行，只报变化，给每个待决策项重建背景并附上会话跳转链接。`/native-watch-agy stop` 结束 |
| 想换模型档位，或者某处坏了 | `/native-routed-setup-agy` | 检测、给出档位建议、你确认后写入、复检。`/native-routed-setup-agy check` 只出报告 |

做一个功能的常见路径：先讨论或 grill 想法 → `to-spec` → `to-tickets` → `/native-implement-spec-routed-agy`。单个改动：在对话里定好方案 → `/native-implement-routed-agy`。

## 角色

- **主会话**负责设计和编排。它不自己探索、调研或实现任务，也不把方案设计交给别的代理。
- **worker** 负责探索、调研、实现、合并，以及修复审查发现的问题。
- **reviewer** 只读审查，诊断疑难失败。它不审查自己写的代码。它只在五种情况下出场：一个要交付的实现提交、发简报前的预检（字面值、数据假设、命令行用法）、一个改过的会写数据的技能、同一故障出现第二次，以及你或两份报告对某条结论有争议、或你要求它核对。探索和调研报告由主会话对照证据验收；想要核对时直接说。
- **委员会**：同一个失败出现第二次时召集的只读子代理，`committee` 列表里有几项就起几个（默认两个），轮流分工：一个深挖根因，下一个质疑现有方案。

这些角色都是用 Antigravity 的 `invoke_subagent` 起的子代理（reviewer 和委员会通过 `define_subagent` 强制禁用写工具）。

## 模型

| 角色 | 默认 | 怎么改 |
| --- | --- | --- |
| worker | `inherit`（当前会话的模型） | 配置里的 `agy.worker`，或 `--worker <档位>` |
| reviewer | `pro` | `agy.reviewer`，或 `--reviewer <档位>` |
| 委员会 | `pro` 和 `pro` | `agy.committee` |

配置文件是 `~/.native-routed/config.yaml`，由 `/native-routed-setup-agy` 写入。取值是 `invoke_subagent` 接受的档位（`inherit`、`flash_lite`、`flash`、`pro`）；Antigravity 由后端动态解析各档位，没有单独的 `effort` 参数。`inherit` 表示省略 `Model`，沿用主会话的模型。运行中如果某个档位起不来，会按固定顺序降级，并在报告里列出来。

## 常见问题

**和 paseo-routed 有什么区别？** 不需要 Paseo daemon、profile 和 roster：角色都是 Antigravity 的子代理，模型档位由一份很小的配置（或默认值）决定。代价是子代理随主会话结束，且 `invoke_subagent` 只暴露 4 个档位，不能指定跨厂商的具体模型。

**笔记放在哪？** `~/.native-routed/notes/<主题>/`，在仓库外面。所有子代理都能读，也不会被提交进仓库。里面的 `session.json` 让 `native-watch-agy` 能找到这次运行。

**reviewer 能写文件吗？** 不能——reviewer 和委员会作为自定义只读子代理运行（`EnableWriteTools: false`），且每次审查完主会话仍会检查 `git status`。

**跑到一半停了。** 说“继续”。子代理活不过重启，主会话会读笔记，检查各个 worktree 的 `git log` 和 `git status`，再把没做完的重新派出去。

**同一个失败反复出现。** 第二次出现时，主会话会召集委员会做独立的根因分析，不让实现者原地重试。

**watch 能直接把我的决定发给其他会话吗？** 不能——Antigravity 没有面向独立顶层会话的跨会话转发工具。`native-watch-agy` 是只读巡检：它给你提供 `conversation://` 跳转链接和可直接粘贴的回复文本，由你切到目标会话回复。
