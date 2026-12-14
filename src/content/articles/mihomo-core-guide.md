---
title: "Mihomo 使用指南：内核特性、协议支持与 YAML 关键配置解析 | 机场clash"
h1: "Mihomo 使用指南：理解 Clash 现代内核的工作原理与进阶配置"
description: "深入浅出介绍 Mihomo（原 Clash.Meta）内核的核心优势、支持的现代代理协议、嗅探（Sniffer）与规则集（Rule-Providers）用法。"
primaryKeyword: "Mihomo 教程"
relatedKeywords: ["Mihomo使用指南", "Clash.Meta", "YAML配置", "Rule-Providers"]
category: "clash"
categoryLabel: "Clash 教程"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
readingMinutes: 10
featuredOnHome: false
---

**Mihomo**（原名 Clash.Meta）是目前整个 Clash 生态实际运转的核心引擎。无论是 Clash Verge Rev 还是 Mihomo Party，本质上都是为 Mihomo 内核提供可视化管理界面。

## 一、Mihomo 内核相比旧版 Clash 的核心升级

1. **全协议支持**：除了传统的 Shadowsocks、VMess、Trojan 外，Mihomo 原生支持 **VLESS（含 Reality）**、**Hysteria2**、TUIC 与 WireGuard，能够兼容 2026-2027 年主流机场的新型抗封锁节点。
2. **域名嗅探（Sniffer）**：当某些客户端或 TUN 流量仅以 IP 形式发起请求时，Sniffer 能通过解析 TLS SNI 或 HTTP Host 还原真实域名，从而让规则分流更准确。
3. **轻量级 Geosite / GeoIP 规则集**：支持自动拉取和按需加载远程 `rule-providers`，大幅减少本地内存占用。

## 二、日常最值得关注的 YAML 参数

虽然绝大多数情况下机场订阅已内置完整配置，但了解以下关键字段有助于排查问题：

```yaml
mixed-port: 7897        # HTTP 与 SOCKS5 混合监听端口
mode: rule              # 推荐保持 rule 规则分流模式
allow-lan: false        # 仅本机使用时保持 false，局域网共享时改为 true
ipv6: false             # 若本地宽带无稳定 IPv6，关闭可减少超时
```

如果您希望在选购机场时优先挑选对 Mihomo 内核友好的服务，可查看[Clash机场推荐专题](/topics/clash-airport/)。
