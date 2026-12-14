---
title: "DNS 异常排查：解决 Clash 网页打不开、Fake-IP 异常与解析缓慢 | 机场clash"
h1: "DNS 异常排查：Clash 开启后域名无法解析或国内网站变慢的修复指南"
description: "系统讲解 Clash 中的 Fake-IP 与 Redir-Host 模式差异，排查浏览器 DoH 冲突、DNS 缓存污染与 TUN 模式下的解析异常。"
primaryKeyword: "DNS 故障排查"
relatedKeywords: ["DNS异常排查", "Fake-IP", "Redir-Host", "DNS污染"]
category: "network"
categoryLabel: "线路知识与排障"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
readingMinutes: 8
featuredOnHome: false
---

当您发现节点延迟正常、部分 IP 可以连通，但浏览器提示 `ERR_NAME_NOT_RESOLVED` 或国内网站加载转圈时，八成是 **DNS 解析链路** 出现了问题。

## 一、快速排查四步法

1. **清理系统 DNS 缓存**：在 Windows PowerShell 或命令提示符执行 `ipconfig /flushdns`；macOS 可执行刷新 mDNSResponder 命令。
2. **关闭浏览器的独立安全 DNS（DoH）**：在 Chrome / Edge 设置中搜索「安全 DNS」，若其强制使用第三方海外 DoH，可能会与 Clash 的分流规则冲突。
3. **理解 Fake-IP 机制**：Mihomo 内核默认常用 `fake-ip` 模式，它会返回一个 `198.18.0.x` 网段的虚拟 IP 给本机应用，从而省去一次本地等待解析的耗时。若部分老旧内网软件不兼容 `198.18.0.x`，可在配置文件中将该域名加入 `fake-ip-filter`。
4. **避免多个代理软件抢占 53 端口**：确认本机未同时运行 AdGuard Home、SmartDNS 或其他虚拟网卡软件。
