---
title:
  en: Global Public Electric Vehicle Charging Infrastructure Annual Report
  zh: 全球电动汽车公共充电基础设施年度报告
date: 2026-11-01
period: { start: '2026', end: '2026' }
organization: { en: The Hong Kong Polytechnic University, zh: 香港理工大学 }
tags:
  - master-project
  - white-paper
  - electric-vehicle
links:
  - type: code
    url: https://github.com/GlobalEVData/Global-EVCS-Annual-Report
  - type: dataset
    url: https://globalevdata.github.io/datasets/
image:
  src: { en: report_en/cover.jpg, zh: report_zh/cover.jpg }
# 同时列入"主要成果"：每份年度报告一条，以 "- " 开头，顺序不限（按 date 排序）
publication:
  - title:
      en: Global Public Electric Vehicle Charging Infrastructure Annual Report (2026)
      zh: 全球电动汽车公共充电基础设施年度报告（2026）
    date: 2026-12-29
    authors: [ruichen-ma, me, ding-chen, xiong-yang, tongzhou-bai, chengxiang-zhuge]
    type: whitepaper
    venue: 
      en: The Hong Kong Polytechnic University; Global Sustainable Transport Innovation and Knowledge Center of China
      zh: 香港理工大学; 中国国际可持续交通创新和知识中心
    doi:
      en: 10.13140/RG.2.2.22688.62723
      zh: 10.13140/RG.2.2.32754.95687
    #   links:
    #     - type: pdf
    #       url: https://...
  # 下一份报告直接重复就好了
---

::lang{code="en"}

- Responsible for developing a global spatial database of electric vehicle charging stations (EVCS), including the collection, cleaning, and standardization of multi-source datasets from OpenStreetMap, national statistical agencies, gridded renewable energy datasets, and other sources.
- Responsible for computational modeling and thematic mapping of public EVCS spatial distribution, including spatial clustering, coverage metrics, and spatial overlay analyses with socioeconomic and land-use data, as well as sustainability assessments covering accessibility, spatial equity, and suitability for wind and solar energy integration.

## Executive Summary

The global transition to electric mobility is entering a new phase, with a growing focus on charging network coverage, user experience, and long-term sustainability as leading markets continue to expand. A comprehensive public charging network is essential to unlocking further electric vehicle (EV) growth, reducing barriers to adoption, and supporting transport decarbonization. China, Europe, and the United States (U.S.) remain the largest EV and public charging markets, while the Association of Southeast Asian Nations (ASEAN) and selected Global South Countries (GS) are growing faster. However, public EV charging stations (EVCSs) remain highly concentrated, accessibility differs substantially between built-up and non-built-up areas, station locations do not automatically align with solar and wind resources, and users continue to report reliability and performance problems. Infrastructure deployment alone does not ensure convenient, equitable, and low-carbon charging.

Drawing primarily on EVCS locations across 54 countries and regions in 2025, population and point-of-interest (POI) data, solar and wind resource rasters, and user reviews in 2024, this report compares six study regions: China, the U.S., Europe, ASEAN, selected GS, and Other Developed Economies (OD). It assesses market development, spatial patterns, accessibility and equity, renewable energy integration potential, and user experience, and draws policy implications from the findings. The main findings are as follows:

- **China, the U.S., and Europe remain the largest EV markets, while emerging markets are growing considerably faster.** From 2020 to 2025, the increase in EV sales was approximately 10 times the 2020 sales level in China, four times in the U.S., and 1.8 times in Europe. Over the same period, the increases in ASEAN and selected GS countries were approximately 46 and 40 times their respective 2020 sales levels. China, ASEAN, and GS increased their shares of global EV stock, while the shares of Europe, the U.S., and OD declined.
- **Public charger deployment is generally positively associated with EV stock, but EVs per public charging point vary systematically across regions.** The U.S. has 33 EVs per public charger, over 85% of EV owners have access to private charging. ASEAN and selected GS have ratios of 19 and 27, respectively, indicating relatively limited public provision. China, Europe, and OD have substantially lower ratios than these emerging markets.
- **Public charging stations are concentrated in a small share of space within the study area.** Spatial concentration is higher in the U.S. than in Chinese mainland and most European countries, particularly along the U.S. West and East Coasts and in parts of the interior. Concentration in ASEAN and GS is generally below the global average. Spatial coverage is greater along economically developed corridors, including China’s southeastern coast, Europe’s “Blue Banana”, and the U.S. West Coast and Northeast.
- **Approximately 44% of the population in the study regions lives within 1 km of a public charging station.** This share reaches 69% in built-up areas but only 24% outside them. Accessibility is generally highest in Japan and South Korea, followed by Europe and China, then the U.S., Canada, Australia, and New Zealand, with ASEAN and GS lagging behind. Built-up/non-built-up gaps are particularly pronounced in China, Europe, ASEAN, and GS.
- **Countries and regions differ markedly in both population coverage and spatial equity.** Singapore, Hong Kong (China), Macao (China), Taiwan (China), and Western European countries such as the Netherlands and Luxembourg perform well on both measures. The U.S., Australia, New Zealand, ASEAN, and emerging GS markets show varying potential for improvement.
- **Aligning EVCS locations with solar and wind resources requires targeted policy support.** Western China has abundant renewable resources but relatively low spatial integration with public EVCSs. Solar integration is stronger in parts of the U.S. Midwest and Southern Europe. Integration with wind resources remains limited in the central and southeastern U.S. and parts of Western Europe.
- **The central user concern is whether chargers work reliably.** Functionality and reliability attract the greatest overall attention and the strongest negative sentiment in China, the U.S., and Europe. Chinese users place greater emphasis on location and availability, while U.S. and European users focus more on functionality, reliability, and charging performance. Negative review shares are higher in summer and winter, and around midday and overnight.

### Policy Implications

These findings support the following policy implications:

- Evaluate deployment using a comprehensive set of measures covering spatial coverage, accessibility, equity, reliability, and solar and wind integration, rather than relying solely on charger counts or EVs per public charger.
- Prioritize network gaps outside built-up areas, in less developed cities, and in emerging markets, and avoid further concentrating infrastructure in a few established hotspots.
- Coordinate charging locations with solar and wind resources for greater environmental benefits. Include proximity to resource-rich areas in site assessments to facilitate local renewable energy use at public EVCSs.
- Incorporate equipment uptime, delivered power relative to rated power, and peak-period availability into subsidy criteria, performance assessments, and interoperability requirements to address reliability concerns.
- Establish comparable open databases and assessment systems for public EVCSs to support international spatial comparisons, planning across regions, and corridor charging.

### Study Regions

The report covers 54 countries and regions in six study regions:

1. **United States**
2. **Europe:** 32 countries, comprising the 27 European Union (EU) member states, the United Kingdom, and the four European Free Trade Association (EFTA) members: Iceland, Liechtenstein, Norway, and Switzerland.
3. **China:** Chinese mainland, Hong Kong (China), Macao (China), and Taiwan (China).
4. **Other Developed Economies:** Canada, Japan, South Korea, New Zealand, and Australia.
5. **ASEAN:** Nine countries, excluding Timor-Leste and Myanmar from the 11 member states.
6. **Selected Global South Countries:** Mexico, South Africa, and Brazil.

![The six study regions](report_en/study-regions.png)

## Download

- [Global Public Electric Vehicle Charging Infrastructure Annual Report (2026)](report_en/global-ev-charging-report-2026-EN.pdf)

## Suggested Citation

Ma, R., Teng, D., Chen, D., Yang, X., Bai, T., & Zhuge, C. (2026). *Global Public Electric Vehicle Charging Infrastructure Annual Report (2026)*. The Hong Kong Polytechnic University; Global Sustainable Transport Innovation and Knowledge Center. https://doi.org/10.13140/RG.2.2.22688.62723
::

::lang{code="zh"}

- 负责建设全球电动汽车充电设施（EVCS）空间数据库，完成多源数据（包括OpenStreetMap、各国统计机构、可再生能源网格数据等）的收集、清洗与标准化处理；
- 负责公共充电站空间分布分析（含聚集度、覆盖度指标测算及其与社会经济、土地利用关系的空间叠置）和可持续性评估（含可达性评估、空间公平性评估及风光潜能适配性评估）的计算建模与专题图编制。

## 执行摘要

全球汽车电动化转型正在由领先市场的规模扩张，转向覆盖范围、使用体验和系统可持续性并重的新阶段。完善的公共充电基础设施服务网络，是进一步释放电动汽车增长潜力、降低使用门槛并支撑交通部门减排的关键条件。中国、欧洲和美国已经形成全球最主要的电动汽车与公共充电设施市场，东盟和全球南方国家代表则显示出更快的增速。与此同时，公共充电设施在空间上高度集聚、建成区内外可达性差距显著、设施布局与风光资源并不自动匹配、用户对可靠性和性能的不满仍然突出，“有桩”并不等于“好用、公平、低碳”。

本报告主要基于2025年全球54个国家或地区的公共充电站位置数据、人口与兴趣点空间数据、风光资源栅格数据以及2024年中美欧用户评论文本数据，从市场追踪、空间分布、可达性与公平性、可再生能源协同和用户体验等角度，对六大研究区域（包括中国、美国、欧洲、东盟、全球南方国家和其他发达国家代表）进行量化比较，并据此提出政策启示。本报告的主要研究结论包括：

- **中美欧仍是全球电动汽车市场主体，但新兴市场增速显著快于成熟市场**。2025年中国电动汽车销量相比2020年增长约10倍，美国约4倍，欧洲约1.8倍；东盟和全球南方代表国家分别约46倍和40倍。保有量结构上，中国、东盟和全球南方国家的全球占比上升，欧洲、美国和其他发达国家占比下降。
- **各国或地区充电设施建设总体与电动汽车保有量成正相关，但公共车桩比存在系统性差异**。美国公共车桩比为33，因其超过85%的电动汽车家庭依赖私人充电；东盟为19、全球南方代表国家为27，公共充电供给相对较少；中国、欧洲及其他发达国家的公共车桩比明显低于上述新兴市场。
- **各国或地区公共充电站均高度集中在少数区域**。美国的聚集度高于中国大陆和绝大多数欧洲国家，并在西海岸、东海岸和部分中部地区表现突出；东盟和全球南方国家的聚集度普遍低于全球均值。覆盖度则明显向经济发达走廊倾斜，如中国东南沿海、欧洲“蓝香蕉”地区以及美国西海岸和东北部。
- **研究区域内约44%的人口生活在距公共充电站直线1公里范围内**。建成区内该比例为69%，建成区外仅24%。可达性由高到低大致为：日韩、欧洲、中国、美加与澳新、东盟和全球南方国家。建成区内外差距在中国、欧洲、东盟和全球南方国家较显著。
- **各国或地区的公共充电站人口覆盖与空间公平性呈现出明显差异**。新加坡、中国港澳台以及荷兰、卢森堡等西欧国家在这两项指标上均表现较好；美国、澳新、东盟和全球南方新兴市场则呈现出不同程度的提升空间。
- **公共充电站布局与风光资源的空间匹配需要专门政策引导**。中国西部省份风光资源丰富，但公共充电站与风电、光伏的适配度偏低；美国中西部和南欧与光伏的匹配较好；美国中部和东南部以及部分西欧国家与风能资源的协同仍然不足。
- **用户体验的核心短板是“能不能充、充得稳不稳”**。中美欧用户最关注充电功能与稳定性，该主题的消极情绪也最强。此外，中国用户更关注位置与可获取性，欧美用户更关注充电性能与运行稳定。夏季和冬季、以及午间与夜间的消极评价占比更高。

### 政策建议

据此，本报告提出以下政策建议：

- 以覆盖度、可达性、公平性、可靠性和风光协同等综合指标，替代单纯以充电桩数量或车桩比衡量建设成效。
- 将建成区外、后发城市和新兴市场的网络补齐作为下一阶段重点，避免设施继续向少数热点地区叠加。
- 统筹充电需求与风光资源分布，将站点布局与高资源区域的空间匹配纳入选址评估，为公共充电设施与可再生能源的就地利用创造条件。
- 把设备在线率、功率兑现率和高峰时段可用性纳入补贴、考核和互联互通要求，回应用户对充电可靠性的关切。
- 建立可比较的公共充电设施开放数据库与评估机制，为跨国空间比较、跨区域规划和走廊充电提供持续的技术支撑。

### 研究区域

报告覆盖六大研究区域，共54个国家或地区：

1. **美国**；
2. **欧洲：** 32国，含27个欧盟成员国、英国，以及欧洲自由贸易联盟（EFTA）的四个成员国，即冰岛、列支敦士登、挪威、瑞士；
3. **中国：** 含中国大陆、中国香港、中国澳门和中国台湾；
4. **其他发达国家：** 包括加拿大、日本、韩国、新西兰和澳大利亚；
5. **东盟9国**（东盟11国中不含东帝汶和缅甸）；
6. **全球南方代表国家：** 墨西哥、南非和巴西。

![本报告六大研究区域](report_zh/study-regions.png)

## 下载链接

- [全球电动汽车公共充电基础设施年度报告（2026）](report_zh/global-ev-charging-report-2026-CN.pdf)

## 建议引用

马瑞晨, 滕定康, 陈鼎, 等. 全球电动汽车公共充电基础设施年度报告（2026）\[R/OL\]. 香港理工大学; 中国国际可持续交通创新和知识中心, 2026. https://doi.org/10.13140/RG.2.2.32754.95687
::
