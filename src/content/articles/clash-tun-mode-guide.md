---
title: "TUN 模式详解：虚拟网卡原理、系统代理对比与开启注意事项 | 机场clash"
h1: "TUN 模式详解：什么时候需要开启 Clash TUN 模式，以及如何正确配置"
description: "深入讲解 Clash TUN 模式的工作原理、与传统系统代理（System Proxy）的区别，以及开启服务模式与排查冲突的实战经验。"
primaryKeyword: "TUN 模式"
relatedKeywords: ["Clash TUN模式", "虚拟网卡", "系统代理区别", "Service Mode"]
category: "clash"
categoryLabel: "Clash 教程"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
readingMinutes: 9
featuredOnHome: false
---

很多新手在使用 Clash 时会疑惑：**已经开启了「系统代理」，为什么终端 `git clone`、`curl` 或某些桌面客户端还是走不了代理？** 这正是 **TUN 模式** 发挥作用的地方。

## 一、系统代理 vs TUN 模式核心区别

- **系统代理（System Proxy）**：在操作系统中设置一个本地 HTTP/SOCKS5 代理地址。优点是轻量、无需管理员权限；缺点是**仅对主动读取系统代理设置的软件有效**（如主流浏览器），许多命令行工具和独立桌面应用会直接忽略它。
- **TUN 模式（虚拟网卡）**：在系统中创建一个虚拟网络适配器，在操作系统三层（IP 层）直接接管所有进出设备的网络数据包，再交由 Mihomo 内核按规则分流。几乎所有应用都会自动受控。

## 二、在 Clash Verge Rev 中开启 TUN 的前提

1. 必须先在「设置 -> Clash 设置」中完成 **服务模式（Service Mode）** 的安装并显示绿色已运行状态。
2. 在主界面打开「TUN 模式」开关即可生效；通常开启 TUN 后可以关闭「系统代理」以避免重复接管。

## 三、开启 TUN 模式后的常见注意事项

- **与国内网游加速器或公司内网 VPN 冲突**：同时存在多个虚拟网卡会导致路由表混乱。需要玩游戏或连公司内网时，建议先关闭 Clash 的 TUN 模式。
- **DNS 配置依赖**：TUN 模式高度依赖 Clash 内置的 DNS 模块（推荐 `enhanced-mode: fake-ip`）。如果发现开启 TUN 后部分国内应用异常，可检查配置文件中的 `skip-domain` 或 `fake-ip-filter` 列表是否完整。
