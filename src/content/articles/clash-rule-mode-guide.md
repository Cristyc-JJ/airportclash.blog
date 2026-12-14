---
title: "Clash 规则模式教程：Rule、Global、Direct 区别与分流原理 | 机场clash"
h1: "Clash 规则模式教程：彻底搞懂 Rule 分流、Global 全局与 Direct 直连"
description: "详细解析 Clash 规则模式（Rule）、全局模式（Global）与直连模式（Direct）的适用场景，教你避免国内流量误走代理浪费额度。"
primaryKeyword: "规则模式"
relatedKeywords: ["Clash规则模式", "Rule模式", "分流规则", "Global全局模式"]
category: "clash"
categoryLabel: "Clash 教程"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
readingMinutes: 8
featuredOnHome: false
---

**规则分流**是 Clash 相比传统 VPN 最核心的优势之一。正确理解三种工作模式，既能保证访问海外资源的流畅度，又能保护国内网站速度并节省套餐流量。

## 三种工作模式对比

| 模式名称 | 英文标识 | 工作逻辑 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **规则模式** | `Rule` | 按域名/IP 规则自动判断直连或走代理 | **99% 日常使用默认推荐** |
| **全局模式** | `Global` | 除保留地址外所有流量强制走选定代理 | 仅用于排查规则误判或访问未收录冷门网站 |
| **直连模式** | `Direct` | 所有流量直接走本地宽带，不经过节点 | 临时需要完全关闭代理但保留 Clash 运行 |

## 一、为什么不建议长期开 Global（全局模式）？

开启 Global 后，您访问国内网盘、观看国内高清视频甚至系统后台更新，都会先绕道海外服务器再返回国内。这不仅会导致国内网页加载变慢，还会飞速消耗您的机场月度流量额度。

## 二、Rule 模式如何实现精准分流？

在 Rule 模式下，Mihomo 内核会自上而下匹配配置文件中的 `rules` 列表：
1. 匹配到国内常用域名（Geosite:CN）或国内 IP 段（GeoIP:CN）时，自动走 `DIRECT`（本地直连）。
2. 匹配到流媒体、AI 服务或海外开发站点时，自动分配至对应的策略组（如香港、日本或美国节点）。
3. 未命中的兜底规则（`MATCH`）通常指向主代理组。

如果您在使用大流量业务时担心流量跑偏，建议前往[大流量机场推荐专题](/topics/high-traffic-airport/)查看更多防误耗技巧。
