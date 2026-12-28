# 键圈资源库

> 按品牌分类整理的客制化键盘圈资源记录：主体信息、产品线、价格带、渠道与每周动态。
> 数据来源为公开渠道（zFrontier / geekhack / NGA / B站 / 品牌官网 / 聚合站），每周一自动更新。由AI整理，仅供参考

## 团况盘点（IC / GB）

<style>
.keb-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:12px;margin:16px 0;align-items:start}
.keb-card{display:flex;flex-direction:column;gap:5px;padding:14px 15px;border:1px solid rgba(128,128,128,.25);border-radius:12px;background:rgba(128,128,128,.06);line-height:1.5;transition:transform .15s,box-shadow .15s,border-color .15s}
.keb-card:hover{transform:translateY(-2px);border-color:#D9A441;box-shadow:0 6px 18px rgba(0,0,0,.1)}
.keb-card:hover .keb-name{color:#B4552D}
.keb-tag{align-self:flex-start;font-size:11px;font-weight:700;letter-spacing:.05em;padding:2px 9px;border-radius:99px}
.keb-tag.ic{background:#FFF3D6;color:#8a6d1a}
.keb-tag.gb{background:#E3F0E3;color:#2f6b2f}
.keb-tag.warn{background:#FDE8E0;color:#a34a20}
.keb-tag.closed{background:#E8E8E8;color:#777}
.keb-name{font-weight:600;font-size:14px}
.keb-desc{font-size:12px;opacity:.78}
.keb-meta{font-size:11px;opacity:.55;margin-top:auto;padding-top:4px}
.keb-img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:8px 8px 0 0;margin:-14px -15px 6px;display:block}
.keb-ph{width:100%;aspect-ratio:16/10;border-radius:8px 8px 0 0;margin:-14px -15px 6px;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;letter-spacing:.08em;color:rgba(255,255,255,.9)}
.keb-ph.s1{background:linear-gradient(135deg,#6b7280,#9ca3af)}
.keb-ph.s2{background:linear-gradient(135deg,#0e7490,#22d3ee)}
.keb-ph.s3{background:linear-gradient(135deg,#92400e,#d97706)}
.keb-qq{font-size:11px;font-weight:600;color:#a34a20;background:#FDE8E0;border-radius:6px;padding:3px 8px;align-self:flex-start;letter-spacing:.02em}
.keb-brands{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin:14px 0}
@media (max-width:1100px){.keb-brands{grid-template-columns:repeat(3,1fr)}}
@media (max-width:640px){.keb-brands{grid-template-columns:repeat(2,1fr)}}
.keb-brand{display:flex;flex-direction:column;border:1px solid rgba(128,128,128,.25);border-radius:12px;background:rgba(128,128,128,.06);overflow:hidden;transition:transform .15s,box-shadow .15s,border-color .15s}
.keb-brand-logo{display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;padding:10px;flex-shrink:0}
.keb-brand-logo img{width:100%;height:100%;object-fit:contain;display:block}
.keb-brand-ch{width:100%;border-collapse:collapse;border-top:1px solid rgba(128,128,128,.18);font-size:11px;line-height:1.5}
.keb-brand-ch td{padding:2.5px 8px;vertical-align:top}
.keb-brand-ch td:first-child{width:44px;color:rgba(128,128,128,.75);white-space:nowrap}
.keb-brand-ch a{word-break:break-all}
.keb-brand:hover{transform:translateY(-2px);border-color:#D9A441;box-shadow:0 6px 18px rgba(0,0,0,.1)}

/* 动态记录胶囊化：紧凑标签 */
.vp-doc h3 + ul{display:flex;flex-wrap:wrap;gap:5px;padding:0;margin:8px 0 0;list-style:none}
.vp-doc h3 + ul li{max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:3px 11px;font-size:11.5px;line-height:1.7;background:rgba(128,128,128,.07);border:1px solid rgba(128,128,128,.24);border-radius:13px;transition:max-width .15s,border-color .15s,background .15s}
.vp-doc h3 + ul li:hover{max-width:640px;white-space:normal;border-color:#D9A441;background:rgba(217,164,65,.08)}
.vp-doc h3 + ul li a{color:#5a554d;text-decoration:none;font-size:11.5px}
.vp-doc h3 + ul li a:hover{color:#a87b1f}
/* 周团况统计表 */
.keb-hist{overflow-x:auto;margin:12px 0;-webkit-overflow-scrolling:touch}
.keb-hist table{border-collapse:collapse;font-size:12px;width:auto}
.keb-hist th,.keb-hist td{border:1px solid rgba(128,128,128,.3);padding:6px 16px;text-align:center;white-space:nowrap}
.keb-hist th{background:rgba(128,128,128,.08);font-weight:600}
.keb-hist td:first-child,.keb-hist th:first-child{text-align:left;position:sticky;left:0;background:var(--vp-c-bg);font-weight:600}
.keb-archive{margin-top:8px}
.keb-archive summary{font-size:12px;color:#999;cursor:pointer}
</style>

> 顶部跟踪当前活跃的 **IC（意向征集）** 与 **GB（开团）** 项目；已截团 / 达标 / 取消的项目移入文末[截团归档](#截团归档)，确认品牌归属的进一步沉淀到下部品牌区产品档案。
> 状态依据帖子标题与最新公告字面判定（延长团购 / 准现货 / MoQ reached / 截团提醒等），具体以帖内为准；QQ 群号为帖内公示车牌（多数未官方认证），加群注意甄别风险；每周一随脚本核查更新。卡片可点击跳转原帖，网格随分辨率自动收缩。

<div class="keb-hist">
<table>
<tr><th>指标</th><th>2026-12-22</th><th>2026-12-28</th></tr>
<tr><td>IC 中数量</td><td>9</td><td>10</td></tr>
<tr><td>GB 数量</td><td>25</td><td>25</td></tr>
<tr><td>截团数量</td><td>3</td><td>3</td></tr>
</table>
</div>


### IC · 意向征集中

<div class="keb-cards">
<a class="keb-card" href="https://config.keyspensory.store/mub-explorer/" target="_blank" rel="noopener"><span class="keb-tag ic">ic</span><span class="keb-name">MUB 模块化</span><span class="keb-desc">6063 铝壳 · 铜底板 · 1U 模块槽（Macropad / Media knob / Utility tray / 2U 盖板）· 在线交互拆解</span><span class="keb-meta">Keyspensory（香港） · 2026-11</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/X9xJmbAAYXyk" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/mod.webp" alt="mod" loading="lazy"><span class="keb-tag ic">IC</span><span class="keb-name">「MOD」模块化键盘</span><span class="keb-desc">配列自定义 · IC-1 征集</span><span class="keb-qq">QQ群 1041919660（未认证）</span><span class="keb-meta">zFrontier · — · 12-01 收录</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/M7jjlxRR3oyY" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/qi65.webp" alt="qi65" loading="lazy"><span class="keb-tag ic">IC</span><span class="keb-name">启65</span><span class="keb-desc">65% · IC + 闲聊更新</span><span class="keb-qq">QQ群 904675575（未认证）</span><span class="keb-meta">zFrontier · — · 12-01 收录</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/brElOqP8VYdk" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/ko_onibi.webp" alt="ko_onibi" loading="lazy"><span class="keb-tag ic">IC</span><span class="keb-name">Ko-Onibi 鬼火60</span><span class="keb-desc">60% · IC 征集</span><span class="keb-qq">QQ群 452158464（未认证）</span><span class="keb-meta">zFrontier · — · 12-03 收录</span></a>
<a class="keb-card" href="https://geekhack.org/index.php?topic=127336.msg3221077" target="_blank" rel="noopener"><span class="keb-ph s1">SUMO</span><span class="keb-tag ic">IC</span><span class="keb-name">Sumo_WKL 40%</span><span class="keb-desc">USB Hub / SD 读卡 · 渲染图阶段</span><span class="keb-meta">geekhack · — · 11-27 收录</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/YVOOxAZz3dGp" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/bella.webp" alt="bella" loading="lazy"><span class="keb-tag ic">IC</span><span class="keb-name">Bella 直列分体</span><span class="keb-desc">高端直列分体 · IC 征集</span><span class="keb-qq">QQ群 635748205（未认证）</span><span class="keb-meta">zFrontier · — · 12-02 收录</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/qEr7ldZKpx3x" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/ripple.webp" alt="ripple" loading="lazy"><span class="keb-tag ic">IC</span><span class="keb-name">Ripple/涟漪 60%</span><span class="keb-desc">可替换门牙 · IC 征集</span><span class="keb-qq">QQ群 551466485（未认证）</span><span class="keb-meta">zFrontier · — · 11-29 收录</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/q5NKqbYxog3x" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/kurisu.webp" alt="kurisu" loading="lazy"><span class="keb-tag ic">IC</span><span class="keb-name">Kurisu TKL</span><span class="keb-desc">TKL · IC 征集</span><span class="keb-qq">QQ群 917166107（未认证）</span><span class="keb-meta">zFrontier · — · 12-02 收录</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/aaXn9x79a9oo" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/oinn65.webp" alt="oinn65" loading="lazy"><span class="keb-tag ic">IC</span><span class="keb-name">OINN 65</span><span class="keb-desc">二色模具预告 · 配套键帽团已开</span><span class="keb-qq">QQ群 118085257（未认证）</span><span class="keb-meta">zFrontier · KBS 关联 · 12-02 收录</span></a>
<a class="keb-card" href="https://geekhack.org/index.php?topic=127283.msg3221076" target="_blank" rel="noopener"><span class="keb-ph s2">nS</span><span class="keb-tag ic">IC</span><span class="keb-name">GMK CYL nuSignal</span><span class="keb-desc">键帽 IC</span><span class="keb-meta">geekhack · — · 11-26 收录</span></a>
</div>

### GB · 开团进行中

<div class="keb-cards">
<a class="keb-card" href="https://www.zfrontier.com/app/flow/v6g73a0oY5Bj" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/visiondn87.webp" alt="visiondn87" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">VisionDN87</span><span class="keb-desc">机械/磁轴套件 · 团购进行中</span><span class="keb-meta">zFrontier · 12-02</span></a>
<a class="keb-card" href="https://m.zfrontier.com/app/flow/0wgxAndm5Bz8" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/seal80.webp" alt="seal80" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Seal80 Dolch Edition</span><span class="keb-desc">80% 套件 · 延长团购（11-29 公告）</span><span class="keb-meta">SENSY 工作室 · 11-26</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/BXN9nQLn36Yr" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/horizon_tkl.webp" alt="horizon_tkl" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Horizon TKL</span><span class="keb-desc">TKL · GB 开启（11-30 预告选色）</span><span class="keb-meta">zFrontier · 11-30</span></a>
<a class="keb-card" href="https://m.zfrontier.com/app/flow/xW6BVXqmA9lp" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/syrin_tkl.webp" alt="syrin_tkl" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Syrin TKL</span><span class="keb-desc">TKL · 准现货 · 实际销售约190套</span><span class="keb-meta">zFrontier · 11-30</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/LZYoA71gdNEw" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/ore60.webp" alt="ore60" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Ore 60%</span><span class="keb-desc">60% · 团购进行中</span><span class="keb-meta">zFrontier · 11-26</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/Xy8oYAyJJKwJ" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/cyberboard_r6.webp" alt="cyberboard_r6" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">CYBERBOARD R6</span><span class="keb-desc">AI 交互套件 · 团购进行中</span><span class="keb-meta">怒喵 Angry Miao · 12-02</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/N36XNLZQqYag" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/mok_air.webp" alt="mok_air" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">MOK AIR</span><span class="keb-desc">75% 矮轴 · 团购进行中</span><span class="keb-meta">zFrontier · 12-03</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/Yy8VABwAoZ01" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/linedge65.webp" alt="linedge65" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Linedge 65%</span><span class="keb-desc">65% · 圆润时代的锐利异类</span><span class="keb-meta">zFrontier · 12-03</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/lJ7EBYXMKMVo" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/paper65.webp" alt="paper65" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">PAPER 65</span><span class="keb-desc">65% · 团购开启</span><span class="keb-meta">zFrontier · 11-29</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/Ow1m7MavxRZw" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/jahre65.webp" alt="jahre65" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Jahre 65%</span><span class="keb-desc">65% · 团购进行中</span><span class="keb-meta">zFrontier · 11-26</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/KobaOnKbaGqP" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/windbonre60.jpg" alt="windbonre60" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Wind-bonre60</span><span class="keb-desc">60% · 团购进行中</span><span class="keb-meta">zFrontier · 12-03</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/ywBAonGbpdWd" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/zhezhi100.webp" alt="zhezhi100" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">折纸100</span><span class="keb-desc">大配列 · 现货团</span><span class="keb-meta">PERMECH · 11-28</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/vEBAEwlZEVEN" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/dock77.webp" alt="dock77" loading="lazy"><span class="keb-tag warn">warn</span><span class="keb-name">Dock77</span><span class="keb-desc">套件 · 团购延期 · 65/80 套</span><span class="keb-meta">zFrontier · 12-02</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/mch/lVbV4kWA6wWa" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/grand_tkl.webp" alt="grand_tkl" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Grand TKL</span><span class="keb-desc">TKL · 定金团</span><span class="keb-meta">zFrontier · 12-01</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/BQq6Wl9JlwOV" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/akuma60.webp" alt="akuma60" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Akuma60</span><span class="keb-desc">60% · 预购团</span><span class="keb-meta">zFrontier · 11-27</span></a>
<a class="keb-card" href="https://m.zfrontier.com/app/flow/LLY15OVKZQVw" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/dia.webp" alt="dia" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Dia by NoNumbers</span><span class="keb-desc">60% · 团购进行中</span><span class="keb-meta">NoNumbers · 11-28</span></a>
<a class="keb-card" href="https://m.zfrontier.com/app/flow/XMBdyA8Xb67A" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/xihexian.webp" alt="xihexian" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">细黑线盲订团</span><span class="keb-desc">键帽 · 进度汇报（含抽奖）</span><span class="keb-meta">zFrontier · 11-27</span></a>
<a class="keb-card" href="https://m.zfrontier.com/app/flow/ZNvbjBLa9E0y" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/1tap_r60.webp" alt="1tap_r60" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">1TAP R60</span><span class="keb-desc">60% · 团购开启</span><span class="keb-meta">zFrontier · 12-03</span></a>
<a class="keb-card" href="https://geekhack.org/index.php?topic=127337.msg3221010" target="_blank" rel="noopener"><span class="keb-ph s3">URSUS</span><span class="keb-tag gb">gb</span><span class="keb-name">Ursus EC & MX 65%</span><span class="keb-desc">EC/MX 双规格 · GB Live（11-25 起）</span><span class="keb-meta">geekhack · 11-27</span></a>
<a class="keb-card" href="https://en.zfrontier.com/products/do25-keyboard-kit" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/do25.png" alt="do25" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">Do.25</span><span class="keb-desc">套件 · 商店 GB</span><span class="keb-meta">zFrontier EN · 12-03</span></a>
<a class="keb-card" href="https://mechanicalkeyboards.com/products/gdk-lab-dk1-60-barebones-60-hotswap-wireless-diy-keyboard-kit-group-buy" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/gdk_dk160.jpg" alt="gdk_dk160" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">GDK Lab DK1-60</span><span class="keb-desc">60% 无线 · GB B 组</span><span class="keb-meta">GDK Lab / MK · 12-03</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/O5akVYxanVq3" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/kbs_oinn65.webp" alt="kbs_oinn65" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">KBS OINN 65</span><span class="keb-desc">键帽 · 团购进行中</span><span class="keb-meta">KBS · 12-03</span></a>
<a class="keb-card" href="https://unikeyboards.com/products/qwertykeys-qk65-mk3-custom-mechanical-keyboard" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/qk65_mk3.jpg" alt="qk65_mk3" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">QK65 Mk3</span><span class="keb-desc">65% · GB 至 12-19（详见 Neo 区）</span><span class="keb-meta">Qwertykeys · 12-03</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/JVMWP7XAWPpg" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/kbdfans_multi.jpg" alt="kbdfans_multi" loading="lazy"><span class="keb-tag gb">gb</span><span class="keb-name">KBDfans 多团进行</span><span class="keb-desc">Chamber TKL / TOFU TKL R2 / Agar micro（详见 KBDfans 区）</span><span class="keb-meta">KBDfans · 12-02</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/pvLvVAvRKnjd" target="_blank" rel="noopener"><span class="keb-ph s1">EM60</span><span class="keb-tag gb">gb</span><span class="keb-name">EM60 R2 / EM65</span><span class="keb-desc">静电容套件 · 早鸟团进行中 · V2 轴座可选</span><span class="keb-meta">MetaKeebs · 12-19</span></a>
</div>

---

## 截团归档

> 已截团 / 达标 / 终止的团项目先归档于此；确认品牌归属后移入对应品牌区产品档案（如 KBDfans 的 Chamber TKL 即为 GB 结束后转现货在售的归档样本）。

<div class="keb-cards">
<a class="keb-card" href="https://www.zfrontier.com/app/flow/EXX5GdjrmVX0" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/dcr8.webp" alt="dcr8" loading="lazy"><span class="keb-tag closed">截团</span><span class="keb-name">D.CR-8 早鸟</span><span class="keb-desc">套件 · 【截团提醒】12-02 · 88 人参团</span><span class="keb-meta">zFrontier · NNNexus X Lab · 12-02</span></a>
<a class="keb-card" href="https://geekhack.org/index.php?topic=127128.0" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/purple.png" alt="GMK CYL Purple" loading="lazy"><span class="keb-tag closed">截团</span><span class="keb-name">GMK CYL Purple</span><span class="keb-desc">键帽 · MoQ reached 12-01</span><span class="keb-meta">geekhack · 待查（关联 Swagkeys 动态） · 12-01</span></a>
<a class="keb-card" href="https://www.zfrontier.com/app/flow/JaYKjPrY5LK1" target="_blank" rel="noopener"><img class="keb-img" src="/images/kebcircle/cards/buckling80.webp" alt="buckling80" loading="lazy"><span class="keb-tag closed">截团</span><span class="keb-name">Buckling 80</span><span class="keb-desc">大配列 · 已截团 · 11 月发货</span><span class="keb-meta">zFrontier · 个人团 GOING · 6 月开团帖</span></a>
</div>


## 品牌索引

<div class="keb-brands">
<div class="keb-brand">
<a class="keb-brand-logo" href="#swagkeys（韩国）" title="Swagkeys（韩国）"><img src="/images/kebcircle/brands/swagkeys.png" alt="Swagkeys" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>官网</td><td><a href="https://swagkeys.com" target="_blank" rel="noopener">swagkeys.com</a> / swagkey.kr</td></tr>
<tr><td>社媒</td><td>Instagram · YouTube · SmartStore</td></tr>
<tr><td>B站</td><td>官方账号（搬运打字音）</td></tr>
<tr><td>QQ群</td><td>—</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#kbdfans（中国深圳）" title="KBDfans（中国·深圳）"><img src="/images/kebcircle/brands/kbdfans.png" alt="KBDfans" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>官网</td><td><a href="https://kbdfans.com" target="_blank" rel="noopener">kbdfans.com</a></td></tr>
<tr><td>Discord</td><td><a href="https://discord.gg/kkzhGQw" target="_blank" rel="noopener">discord.gg/kkzhGQw</a></td></tr>
<tr><td>社媒</td><td>Instagram · YouTube · Reddit</td></tr>
<tr><td>QQ群</td><td>—</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#owlab（ow-欧文）" title="OwLab（OW 欧文）"><img src="/images/kebcircle/brands/owlab.png" alt="OwLab" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>经销</td><td><a href="https://www.qwertykeys.com" target="_blank" rel="noopener">qwertykeys.com</a>（海外总经销）</td></tr>
<tr><td>Discord</td><td><a href="https://discord.gg/7wFQVqsF82" target="_blank" rel="noopener">官方服务器</a>（invite 见官方帖）</td></tr>
<tr><td>国内</td><td>淘宝 / 微商（无官方店）</td></tr>
<tr><td>QQ群</td><td>—</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#neo（qwertykeys-生态）" title="Neo（Qwertykeys 生态）"><img src="/images/kebcircle/brands/qwertykeys.png" alt="Neo Qwertykeys" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>官网</td><td><a href="https://www.qwertykeys.com" target="_blank" rel="noopener">qwertykeys.com</a></td></tr>
<tr><td>Discord</td><td><a href="https://discord.gg/qwertykeys" target="_blank" rel="noopener">discord.gg/qwertykeys</a></td></tr>
<tr><td>经销</td><td>Divinikey · Mechboards · UniKeys</td></tr>
<tr><td>QQ群</td><td>—</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#matrix-lab（matrix）" title="Matrix Lab"><img src="/images/kebcircle/brands/matrix.png" alt="Matrix Lab" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>QQ群</td><td>21995019（官方老群）</td></tr>
<tr><td>QQ群</td><td>517578297（2022 新群）</td></tr>
<tr><td>官网</td><td><a href="https://www.matrixlab.store" target="_blank" rel="noopener">matrixlab.store</a></td></tr>
<tr><td>Discord</td><td><a href="https://discord.gg/qjXXSBF" target="_blank" rel="noopener">discord.gg/qjXXSBF</a></td></tr>
<tr><td>社媒</td><td>IG @matrixcccc · matrix-lab.cn</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#老周（vastlab-瓦斯特传媒--dimi-studio）" title="老周（vastlab / DiMi Studio）"><img src="/images/kebcircle/brands/laozhou.png" alt="老周工作室" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>QQ群</td><td>封闭开团群（群号不公开）</td></tr>
<tr><td>国内</td><td>淘宝直售（Alice / 大头 / 68）</td></tr>
<tr><td>海外</td><td>ELBoard 代理 · geekhack / eschit</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#undefined-studio（us疑似停运）" title="Undefined Studio（疑似停运）"><img src="/images/kebcircle/brands/undefined.png" alt="Undefined Studio" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>渠道</td><td>无公开渠道（疑似停运）</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#奶瓶外设工作室" title="奶瓶外设工作室"><img src="/images/kebcircle/brands/naiping.png" alt="奶瓶外设工作室" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>小红书</td><td>奶瓶外设（号 6922622632）</td></tr>
<tr><td>淘宝</td><td>待确认</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#nnnexus-x-lab" title="NNNexus X Lab（D.CR-8）"><img src="/images/kebcircle/brands/nnnexus.png" alt="NNNexus X Lab" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>开团</td><td><a href="https://www.zfrontier.com/app/flow/J9q0ygv3KAvN" target="_blank" rel="noopener">zFrontier GB 帖</a></td></tr>
<tr><td>QQ群</td><td>见 GB 帖公示车牌</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" href="#buckling-系列" title="Buckling 系列（个人团 GOING）"><img src="/images/kebcircle/brands/buckling.png" alt="Buckling" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>开团</td><td><a href="https://www.zfrontier.com/app/flow/JaYKjPrY5LK1" target="_blank" rel="noopener">zFrontier GB 帖</a></td></tr>
<tr><td>表单</td><td>石墨表单（帖内公示）</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" title="鱼香的外设事务所"><img src="/images/kebcircle/brands/yuxiang.svg" alt="鱼香的外设事务所" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>QQ群</td><td>850515292</td></tr>
<tr><td>闲鱼</td><td>鱼香的外设事务所（二手剪线键盘）</td></tr>
<tr><td>主营</td><td>鱼香的机箱（自制）</td></tr>
</table>
</div>
<div class="keb-brand">
<a class="keb-brand-logo" title="MetaKeebs（静电容生态）"><img src="/images/kebcircle/brands/metakeebs.svg" alt="MetaKeebs" loading="lazy"></a>
<table class="keb-brand-ch">
<tr><td>QQ群</td><td>1035609046（加群等表单）</td></tr>
<tr><td>主营</td><td>MetaPulse 静电容生态（PCB/推杆/轴座/胶碗 RS·BS）· EM60% 套件</td></tr>
<tr><td>动态</td><td><a href="https://www.zfrontier.com/app/flow/ryK3qrBaP3E8" target="_blank" rel="noopener">EM60% IC</a> · <a href="https://www.zfrontier.com/app/flow/pvLvVAvRKnjd" target="_blank" rel="noopener">EM60 R2/EM65 早鸟团</a></td></tr>
<tr><td>淘宝</td><td>Metakeebs（内胆/配件直售）</td></tr>
</table>
</div>
</div>

---

## Swagkeys（韩国）

<table>
  <tr><td rowspan="5" style="padding:8px 16px 8px 8px;vertical-align:top"><img src="/images/kebcircle/swagkeys_eave.png" width="280" alt="swagkeys_eave"><br><em style="font-size:12px;color:#909090">Swagkeys 自有品牌套件 EAVE</em></td>
<td style="white-space:nowrap"><strong>主体</strong></td><td>Swagkeys，2020 年成立于韩国富川</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>自有品牌套件（EAVE65 / Transition / Shelby / Integral）+ SWG 键帽 + Knight 卫星轴；韩国区代理 Owlab / QK / MatrixLab / TickType / 怒喵</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>套件 $60-399，键帽 $15 起</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>官网 swagkeys.com + swagkey.kr、Instagram、YouTube、SmartStore；zFrontier 经销；B站官方账号（搬运 YouTube 打字音）</td></tr>
  <tr><td style="white-space:nowrap"><strong>定位</strong></td><td>vendor 分销 + 自有品牌双线，与国内代理模式同构</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/swagkeys_eave.png" width="110"></td><td style="white-space:nowrap"><a href="https://swagkeys.com/products/sw-eave65" target="_blank"><strong>EAVE65</strong></a></td><td>65% 铝套件</td><td>$239 起</td><td style="white-space:nowrap">2025</td><td>在售</td><td>当家爆款：官网主打，B站打字音视频传播最广，zFrontier 二手出物频率高</td></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/swagkeys_transition.png" width="110"></td><td style="white-space:nowrap"><a href="https://divinikey.com/products/swagkeys-transition-lite-tkl-keyboard" target="_blank"><strong>Transition Lite</strong></a></td><td>TKL 套件（PC 壳）</td><td>$60 起</td><td style="white-space:nowrap">2024</td><td>在售</td><td>入门爆款：原版 Transition TKL 铝壳（GB $299+ 档）的普及款，海外社区讨论度高</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>Shelby</strong></td><td>80% 铝套件</td><td>$300+ 档</td><td style="white-space:nowrap">2022</td><td>在售</td><td>B站官方号主打展示款</td></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/swagkeys_swg_keycaps.png" width="110"></td><td style="white-space:nowrap"><a href="https://serpentkeys.co.uk/collections/vendors?q=Swagkeys" target="_blank"><strong>SWG 键帽</strong></a></td><td>键帽系列</td><td>$15 起</td><td style="white-space:nowrap">持续上新</td><td>在售</td><td>Forest Cadet 等配色在 zFrontier 有售，二手流通活跃</td></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/swagkeys_integral.png" width="110"></td><td style="white-space:nowrap"><a href="https://swagkeys.com/products/swagkeys-x-jjw-integral" target="_blank"><strong>Integral</strong></a></td><td>套件</td><td>$60-200 档</td><td style="white-space:nowrap">2024-10 公布</td><td>在售</td><td>入门价位段</td></tr>
  <tr><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/EXX5GdjrmVX0" target="_blank"><strong>D.CR-8 早鸟</strong></a></td><td>套件</td><td>待补</td><td style="white-space:nowrap">2026</td><td>已截团</td><td>截团归档自动关联</td></tr>
  <tr><td style="white-space:nowrap"><a href="https://geekhack.org/index.php?topic=127128.0" target="_blank"><strong>GMK CYL Purple</strong></a></td><td>键帽</td><td>待补</td><td style="white-space:nowrap">2026</td><td>已截团</td><td>截团归档自动关联</td></tr>
</table>

### 动态记录
<!-- dynamics:swagkeys:start -->
- 2026-12-22：[[IC] GMK Knight](https://geekhack.org/index.php?topic=126906.0%3Bwap2)
- 2026-12-28：[‎TabTrack - Click Counter App - App Store](https://apps.apple.com/cn/app/tabtrack-click-counter/id6762002051)
- 2026-12-18：[[GB] NP-R - Numpad Retro. UNITS ARE BEING DELIVERED TO VENDORS CH FORWARDERS](https://geekhack.org/index.php?topic=126401.msg3221262)
- 2026-12-16：[[IC] GMK Knight](https://geekhack.org/index.php?topic=126906.msg3221251)
- 2026-12-18：[Venta al por mayor teclado mecánico k28-Compra los mejores teclado mecánico k...](https://spanish.alibaba.com/wholesale/k28-mechanical-keyboard.html)
- 2026-12-20：[Keyboard Builders' Digest](https://mail.kbd.news/)
- 2026-12-20：[Group Buy Keycaps – Bowl Keyboards](https://bowlkeyboards.com/collections/group-buy-keycaps)
- 2026-12-14：[Prebuilt & Custom Mechanical Keyboards Store in Australia | Keebz N Cables](https://keebzncables.com)
- 2026-12-08：[[IC] GMK Knight](https://geekhack.org/index.php?topic=126906.0)
- 2026-12-14：[Mino Keys | Custom Mechanical Keyboards, Switches & Keycaps — Canada](https://minokeys.com)
- 2026-12-12：[Venta al por mayor rey teclado mecánico-Compra los mejores rey teclado mecáni...](https://spanish.alibaba.com/wholesale/king-mechanical-keyboard.html)
- 2026-12-14：[FAQ — Mechanical Keyboard Guide | KeebTracker](https://keebtracker.org/faq)
- 2026-12-14：[Group Buy Tracker — KeebTracker](https://keebtracker.org/group-buys)
- 2026-12-08：[입고 및 예약판매 현황 | Notion](https://swagkeys.notion.site/caee1072540c44b2bf5a4548df992908)
- 2026-12-08：[FAQ — Mechanical Keyboard Guide | KeebTracker](https://keebtracker.org/faq)
- 2026-12-08：[Group Buy Tracker — KeebTracker](https://keebtracker.org/group-buys)
- 2026-12-08：[MW Reel to Reel | May 12th - May 31st - Group Buy Keycaps | KeyAtlas - KeyAtlas](https://keyatlas.io/projects/mw-reel-to-reel-may-12th-may-31st)
- 2026-12-01：[[GB] GMK CYL Purple. | MoQ reached!](https://geekhack.org/index.php?topic=127128.0)
- 2026-12-03：[KbLeds vs Keyboard Notifier (2026) — Compare Features & Reviews](https://sugggest.com/compare/kbleds-vs-keyboard-notifier)
- 2026-12-03：[FAQ — Mechanical Keyboard Guide | KeebTracker](https://keebtracker.org/faq)
- 2026-12-01：[[GB] GMK CYL Purple. | MoQ reached!](https://geekhack.org/index.php?topic=127128.0)
- 2026-12-03：[Active Keyboard Group Buys - KeyAtlas](https://keyatlas.io/discover/group-buys)
- 2026-12-03：[3C好物集合](https://mall.bilibili.com/act/aicms/AqR3i7OiEA.html)
- 2026-12-03：[KbLeds vs Keyboard Notifier (2026) — Compare Features & Reviews](https://sugggest.com/compare/kbleds-vs-keyboard-notifier)
- 2026-12-03：[FAQ — Mechanical Keyboard Guide | KeebTracker](https://keebtracker.org/faq)
- 2026-12-03：[Group Buy Tracker — KeebTracker](https://keebtracker.org/group-buys)
- 2026-12-03：建档，资源库初版上线。
<!-- dynamics:swagkeys:end -->

---

## 老周（vastlab 瓦斯特传媒 / DiMi Studio）

<table>
  <tr><td rowspan="6" style="padding:8px 16px 8px 8px;vertical-align:top"><img src="/images/kebcircle/dimi75.png" width="280" alt="dimi75"><br><em style="font-size:12px;color:#909090">老周代表作品 DIMI 75</em></td>
<td style="white-space:nowrap"><strong>主体</strong></td><td>vastlab 瓦斯特传媒（国内）/ DiMi Studio（海外），主理人"老周"，圈内"知名老团长"，东莞（键圈"洗脚帮"梗来源）</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>性价比铝坨坨套件，马甲极多：报废65（Zhou65）/ Korno65 / Lumos（Alice 首代）/ dimi75 / dimi80 / dimi Alice / ff65 / ff75（青蛙标）/ dbp75 / hy68 / zuna80 / 老周分体（2025 新品）</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>约 ¥400-1200：报废65 约 500、dimi75 千元内、dimi Alice 约 950-1120</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>QQ 群开团（封闭难找）+ 淘宝直售部分现货（Alice / 大头 / 68）；海外 DiMi Studio 走 ELBoard 代理 + geekhack / eschit 开团</td></tr>
  <tr><td style="white-space:nowrap"><strong>口碑</strong></td><td>NGA：22 年推荐 → 24 年降温（结构无新意/手感偏硬）；主攻"姐妹市场"女性向，晋江社群有大量一手口碑；"经常失踪"发货售后口碑一般；二手保值易出</td></tr>
  <tr><td style="white-space:nowrap"><strong>风格</strong></td><td>官方几乎零运营，B站全靠 UP 自来水评测刷屏；圆润设计</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/dimi75.png" width="110"></td><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/DrlGNzaP8gRZ" target="_blank"><strong>dimi75</strong></a></td><td>75% 铝套件（双模）</td><td>千元内</td><td style="white-space:nowrap">2022</td><td>淘宝现货</td><td>圈内"穷哥们75"口碑爆款，B站评测视频数量同价位最多，NGA 高频推荐入门</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/V6ljabjVN8ww" target="_blank"><strong>dimi Alice</strong></a></td><td>Alice 配列铝套件</td><td>约 ¥950-1120</td><td style="white-space:nowrap">—</td><td>淘宝现货</td><td>被称为 Alice 配列性价比天花板，晋江姐妹市场一手口碑最多</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://www.bilibili.com/video/BV1mq421w7Ms" target="_blank"><strong>ff65 / ff75</strong></a></td><td>65%/75% 新版系列</td><td>千元内</td><td style="white-space:nowrap">2024</td><td>开团/现货</td><td>青蛙标新版，B站 UP（PNKeyboard 等）持续追踪</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>报废65（Zhou65）</strong></td><td>65% 铝套件</td><td>约 ¥500</td><td style="white-space:nowrap">约2021</td><td>二手流通</td><td>"五百块的老周"出圈梗，二手好出</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>dbp75 / hy68 / zuna80</strong></td><td>其他马甲款</td><td>¥400-800 档</td><td style="white-space:nowrap">hy68 2023</td><td>间歇开团</td><td>马甲产品线，群内开团为主</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>老周分体</strong></td><td>分体键盘（2025 新品）</td><td>待定</td><td style="white-space:nowrap">2025</td><td>新发布</td><td>B站首发评测出现</td></tr>
</table>

### 动态记录
<!-- dynamics:laozhou:start -->
- 2026-12-11：[怎么能做到又大又小的?| ZM50【GB代发】](https://www.zfrontier.com/app/flow/vm75qdRzr01j)
- 2026-12-03：建档，资源库初版上线。
<!-- dynamics:laozhou:end -->

---

## KBDfans（中国·深圳）

<table>
  <tr><td rowspan="5" style="padding:8px 16px 8px 8px;vertical-align:top"><img src="/images/kebcircle/kbdfans_chamber.png" width="280" alt="kbdfans_chamber"><br><em style="font-size:12px;color:#909090">KBDfans Chamber TKL</em></td>
<td style="white-space:nowrap"><strong>主体</strong></td><td>KBDfans，中国深圳的老牌客制化键盘商店（官网 FAQ 自述 "We are a store in China"；国内认知度最高的品牌商店之一）</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>自有品牌套件（Chamber TKL 等）+ KBD75 / KBD67 系列延续款、键帽、轴体、工具配件；兼营社区团购</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>套件约 $100-300，配件覆盖全价位</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>官网 kbdfans.com（现货为主）、Discord、Reddit r/MechanicalKeyables 社区、Instagram、YouTube</td></tr>
  <tr><td style="white-space:nowrap"><strong>定位</strong></td><td>全品类一站式 vendor，现货库存深厚，新人入坑首选渠道之一</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/kbdfans_kbd67lite.png" width="110"></td><td style="white-space:nowrap"><a href="https://mechanicalkeyboards.com/products/kbdfans-kbd67-lite-r3-mechanical-keyboard-diy-kit" target="_blank"><strong>KBD67 Lite</strong></a></td><td>65% 入门套件</td><td>约 $100-150</td><td style="white-space:nowrap">约2020</td><td>在售</td><td>圈内经典入门爆款，Reddit/NGA 新人推荐高频出现</td></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/kbdfans_chamber.png" width="110"></td><td style="white-space:nowrap"><a href="https://kbdfans.com/products/chamber-tkl" target="_blank"><strong>Chamber TKL</strong></a></td><td>TKL 声学套件</td><td>约 $200-300</td><td style="white-space:nowrap">2026</td><td>现货在售</td><td>本周官网主推，声学结构卖点</td></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/kbdfans_kbd75.png" width="110"></td><td style="white-space:nowrap"><a href="https://keebsforall.com/products/kbdfans-kbd75-mechanical-keyboard-kit" target="_blank"><strong>KBD75</strong></a></td><td>75% 套件系列</td><td>约 $150-250</td><td style="white-space:nowrap">约2018</td><td>在售</td><td>老牌延续款，迭代多年</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://kbdfans.com/products/tofu60-3-0" target="_blank"><strong>TOFU 系列</strong></a></td><td>60% 套件</td><td>约 $100-200</td><td style="white-space:nowrap">2017</td><td>在售</td><td>GH60 生态经典壳体</td></tr>
</table>

### 动态记录
<!-- dynamics:kbdfans:start -->
- 2026-12-24：[[GB] GMK Arcade - August 3rd 2026](https://geekhack.org/index.php?topic=126958.0%3Bimode)
- 2026-12-21：[Keyboard Stock Tracker — KeebTracker](https://keebtracker.org/stock-tracker)
- 2026-12-28：[KBDfans – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/?ref=shoobs)
- 2026-12-27：[「GB」TOFU TKL & PBTfans Lucy联名键盘套件](https://m.zfrontier.com/app/flow/O5QnMQgdPLjK)
- 2026-12-28：[Active Keyboard Group Buys - KeyAtlas](https://keyatlas.io/discover/group-buys)
- 2026-12-28：[About KeebTracker — Mechanical Keyboard Stock Tracker](https://keebtracker.org/about)
- 2026-12-28：[FAQ — Mechanical Keyboard Guide | KeebTracker](https://keebtracker.org/faq)
- 2026-12-28：[KeyAtlas - Mechanical Keyboard Community Hub](https://keyatlas.io/)
- 2026-12-28：[KBDfans® Mechanical Keyboards Store](https://www.finger.army/apps/kbd-notify/product-updates)
- 2026-12-28：[Aiglatson Studio - KeyAtlas](https://keyatlas.io/vendors/aiglatson-studio)
- 2026-12-21：[「GB」Cat60 键盘套件 支持Wooting60HE改装](https://www.zfrontier.com/app/flow/7G9RMd35mP5p)
- 2026-12-18：[KBDfans](https://www.zfrontier.com/app/brand/345/post)
- 2026-12-20：[Diseño de un teclado mecánico de alta gama](https://riunet.upv.es/bitstream/handle/10251/173731/Martinez%20-%20diseno%20de%20un%20teclado%20mecanico%20de%20alta%20gama.pdf)
- 2026-12-20：[Механические клавиатуры и места их обитания](https://psv4.vkuserphoto.ru/s/v1/d/VBABQJuY1fVusCplD4bDuBcRY435t7zVwxQSg-HDKu9fXFBiO9ETFR-lsDCJmFhKkQ3zKcs8iD4tCSUXD1mgdYA0ClhS_M9PT_pwq0mS5GtDe-os/Lebovski_mekh_gayd_v1_2.pdf)
- 2026-12-20：[KBDfans – KBDfans® Mechanical Keyboards Store](https://kbdfans.cn/)
- 2026-12-20：[Keyboard Group Buys (2026): 84 Compared from $19](https://keeb-finder.com/keyboards/filter/group-buys)
- 2026-12-20：[Keyboard Price History Tracker — KeebTracker](https://keebtracker.org/price-history)
- 2026-12-20：[Keyboard Vendors Directory | KeyAtlas - KeyAtlas](https://keyatlas.io/discover/vendors)
- 2026-12-12：[「GB」TOFULL 键盘套件](https://www.zfrontier.com/app/flow/ZGVVGlX5qAaX)
- 2026-12-11：[[GB] Smurve80 | 真曲面 · 特制电磁阀 · 三模](https://www.zfrontier.com/app/flow/NMLYNpbBXaok)
- 2026-12-14：[「GB」GMK CYL Arcade 键帽](https://m.zfrontier.com/app/flow/z950vzRdoB58)
- 2026-12-14：[KBDfans – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/?sacode=37mumr)
- 2026-12-14：[Projektupdates – Status aller Group-Buys & Vorbestellungen](https://monacokeys.de/pages/project-updates)
- 2026-12-14：[Agar Micro – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/products/agar-micro)
- 2026-12-11：[KBDfans的微博_新浪新闻](https://www.sina.cn/media/6476069000)
- 2026-12-13：[【IC】Ko-Onibi 鬼火60|下一抹鬼火，由你来决定!](https://www.zfrontier.com/app/flow/brElOqP8VYdk)
- 2026-12-14：[How We Verify Our Data — Methodology | KeebTracker](https://keebtracker.org/methodology)
- 2026-12-06：[【GB】Sebas CN By Nuxros X Kezewa](https://www.zfrontier.com/app/flow/YVMjb0JLBVQw)
- 2026-12-06：[「GB」TOFU TKL R2 键盘套件（预计12月出货）](https://m.zfrontier.com/app/flow/LJzdVBJjma73)
- 2026-12-03：[[GB] GMK CYL Selene | Production Complete](https://geekhack.org/index.php?topic=126681.msg3220825)
- 2026-12-08：[T1 Switches, Durock, and the Stealios Controversy](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/5e643703f244c97e616d79d4/1583625989435/T1+Switches%2C+Durock%2C+and+the+Stealios+Controversy.pdf)
- 2026-12-08：[KBDfans – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/?sacode=37mumr)
- 2026-12-08：[Projektupdates – Status aller Group-Buys & Vorbestellungen](https://monacokeys.de/pages/project-updates)
- 2026-12-08：[HX-40 – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/products/hx-40)
- 2026-12-07：[KBDfans的微博_新浪新闻](https://www.sina.cn/media/6476069000)
- 2026-12-07：[「GB」TOFU TKL & PBTfans Lucy联名键盘套件](https://www.zfrontier.com/app/flow/O5QnMQgdPLjK)
- 2026-12-07：[「GB」Agar micro键盘套件](https://www.zfrontier.com/app/flow/wk8gOgpv79k1)
- 2026-12-07：[「GB」Chamber TKL键盘套件](https://www.zfrontier.com/app/flow/JVMWP7XAWPpg)
- 2026-12-07：[【IC】Ko-Onibi 鬼火60|下一抹鬼火，由你来决定!](https://www.zfrontier.com/app/flow/brElOqP8VYdk)
- 2026-12-03：[T1 Switches, Durock, and the Stealios Controversy](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/5e643703f244c97e616d79d4/1583625989435/T1+Switches%2C+Durock%2C+and+the+Stealios+Controversy.pdf)
- 2026-12-03：[KBDfans – KBDfans® Mechanical Keyboards Store](https://kbdfans.myshopify.com/)
- 2026-12-03：[Projektupdates – Status aller Group-Buys & Vorbestellungen](https://monacokeys.de/pages/project-updates)
- 2026-12-03：[磁轴快人一步-淘宝逛一逛](https://guangtao.taobao.com/topic-187100924.html)
- 2026-12-03：[[GB] Chamber TKL Keyboard Kit (invoice request) – SoupKeys](https://www.soupkeys.com/products/gb-chamber-tkl-keyboard-kit-invoice-request)
- 2026-12-03：[Agar Micro – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/products/agar-micro/r?id=dqdg13)
- 2026-12-03：[「GB」TOFU TKL & PBTfans Lucy联名键盘套件](https://www.zfrontier.com/app/flow/O5QnMQgdPLjK)
- 2026-12-02：[「现货」Athena 75 雅典娜键盘套件](https://www.zfrontier.com/app/flow/oyP53dOQOMxW)
- 2026-12-03：[【IC】Ko-Onibi 鬼火60|下一抹鬼火，由你来决定!](https://www.zfrontier.com/app/flow/brElOqP8VYdk)
- 2026-11-26：[[IC] GMK CYL nuSignal (Blue on Black)](https://geekhack.org/index.php?topic=127283.msg3221076)
- 2026-12-03：[How We Verify Our Data — Methodology | KeebTracker](https://keebtracker.org/methodology)
- 2026-12-03：[GMK CYL Mictlan Rebirth – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/collections/gmk-pre-order/products/gmk-cyl-mictlan-rebirth)
- 2026-12-02：[「GB」TOFU TKL R2 键盘套件](https://m.zfrontier.com/app/flow/LJzdVBJjma73)
- 2026-12-03：[T1 Switches, Durock, and the Stealios Controversy](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/5e643703f244c97e616d79d4/1583625989435/T1+Switches%2C+Durock%2C+and+the+Stealios+Controversy.pdf)
- 2026-12-03：[KBDfans – KBDfans® Mechanical Keyboards Store](https://kbd.fans/#MainContent)
- 2026-12-03：[Projektupdates – Status aller Group-Buys & Vorbestellungen](https://monacokeys.de/pages/project-updates)
- 2026-12-02：[磁轴快人一步-淘宝逛一逛](https://guangtao.taobao.com/topic-187100924.html)
- 2026-12-03：[[GB] Chamber TKL Keyboard Kit (invoice request) – SoupKeys](https://www.soupkeys.com/products/gb-chamber-tkl-keyboard-kit-invoice-request)
- 2026-12-01：[KBDfans的微博_新浪新闻](https://www.sina.cn/media/6476069000)
- 2026-12-02：[「GB」TOFU TKL & PBTfans Lucy联名键盘套件](https://www.zfrontier.com/app/flow/O5QnMQgdPLjK)
- 2026-12-03：[Agar Micro – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/products/agar-micro/r?id=dqdg13)
- 2026-12-02：[「GB」Chamber TKL键盘套件](https://www.zfrontier.com/app/flow/JVMWP7XAWPpg)
- 2026-12-03：[「GB」Agar micro键盘套件](https://www.zfrontier.com/app/flow/wk8gOgpv79k1)
- 2026-12-02：[【IC】Ko-Onibi 鬼火60|下一抹鬼火，由你来决定!](https://www.zfrontier.com/app/flow/brElOqP8VYdk)
- 2026-12-03：[How We Verify Our Data — Methodology | KeebTracker](https://keebtracker.org/methodology)
- 2026-12-03：[GMK CYL Mictlan Rebirth – KBDfans® Mechanical Keyboards Store](https://kbdfans.com/collections/gmk-pre-order/products/gmk-cyl-mictlan-rebirth)
- 2026-12-03：建档，资源库初版上线。本周官网 Chamber TKL 等款现货在售。

<details class="keb-archive"><summary>已归档（1）</summary>

- 2026-12-05：[KBDfans 2025.8 产品信息丨团购进度（截团 09-11 · 预计9月初出货）](https://www.zfrontier.com/app/flow/QBbdaog0Zqkv)
</details>
<!-- dynamics:kbdfans:end -->

---

## OwLab（OW 欧文）

<table>
  <tr><td style="white-space:nowrap"><strong>主体</strong></td><td>OwLab（欧文），2020 年由国内设计师 TT + Nomi 以 Voice65 起家；现属 Qwertykeys 官方生态三品牌之一（官网 About 页列名），韩国 Swagkeys 亦将其列为代理品牌</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>中高端铝坨坨套件 + 磁轴新品（OW60）；设计路线偏 experimental / artistic（官方描述）</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>套件 $100-400 档（海外经销价）</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>qwertykeys.com（海外总经销）、Wooting 商店分销 OW60；国内淘宝 / 微商、zFrontier 历史团帖</td></tr>
  <tr><td style="white-space:nowrap"><strong>口碑</strong></td><td>Voice65 打字音经典（AndyVNguyen 等海外 UP 视频传播广）；早期国内预热即受关注</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/emaQmlPb31B5" target="_blank"><strong>Voice65</strong></a></td><td>65% 铝套件</td><td style="white-space:nowrap">2020</td><td>绝版 / 二手流通</td><td>2020-09 国内预热开团、2021-01 海外 GB；打字音视频长期流传</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>Bear65</strong></td><td>65% 人体工学套件</td><td style="white-space:nowrap">2020</td><td>绝版</td><td>geekhack GB 2020-07-15 开团</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>OW60</strong></td><td>60% 磁轴套件</td><td style="white-space:nowrap">—</td><td>在售</td><td>Wooting 官网商店分销上架</td></tr>
</table>

### 动态记录
<!-- dynamics:owlab:start -->
- 2026-12-08：[QwertyKeys | Premium Custom Mechanical Keyboards & Accessories – Qwertykeys](https://www.qwertykeys.com/)
- 2026-11-29：[FPS玩家速抢磁轴键盘-淘宝逛一逛](https://guangtao.taobao.com/topic-200325368.html)
- 2026-12-03：建档，资源库初版上线。
<!-- dynamics:owlab:end -->

---

## Neo（Qwertykeys 生态）

<table>
  <tr><td rowspan="5" style="padding:8px 16px 8px 8px;vertical-align:top"><img src="/images/kebcircle/qwertykeys_neo65.png" width="280" alt="qwertykeys_neo65"><br><em style="font-size:12px;color:#909090">Neo65（Divinikey 经销页）</em></td>
<td style="white-space:nowrap"><strong>主体</strong></td><td>Qwertykeys，旗下三品牌生态（Qwertykeys / OwLab / Percent Studio）；"Neo 系列"为其现货性价比产品线</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>Neo 系列现货 / 预售套件（Neo65 / Neo80 / Neo60 / Neo98 / Neo65 Core Plus）+ QK 系列（QK65 Mk3 / QK80 Mk2 / HEX80 磁轴）</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>Neo 系列 $105-260，磁轴 / 高配款更高</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>官网 qwertykeys.com + 全球经销商店（Divinikey / Mechboards / UniKeys 等）；韩国 Swagkeys 代理</td></tr>
  <tr><td style="white-space:nowrap"><strong>定位</strong></td><td>现货制性价比路线，官网常年常驻库存，新人到进阶通吃</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/qwertykeys_neo65.png" width="110"></td><td style="white-space:nowrap"><a href="https://www.qwertykeys.com/collections/neo-product-collection" target="_blank"><strong>Neo65</strong></a></td><td>65% 铝套件</td><td style="white-space:nowrap">约2023</td><td>现货 / 预售</td><td>聚合站 keeb-finder 记录 2023 年发布；Core Plus $105 档常年现货，经销商店铺货面广</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://www.qwertykeys.com/products/neo80-cu-custom-mechanical-keyboard" target="_blank"><strong>Neo80 Cu</strong></a></td><td>80% 铝套件</td><td style="white-space:nowrap">约2024</td><td>FINAL STOCK</td><td>官网收官库存在售，$259.99</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://unikeyboards.com/products/qwertykeys-qk65-mk3-custom-mechanical-keyboard" target="_blank"><strong>QK65 Mk3</strong></a></td><td>65% 套件</td><td style="white-space:nowrap">2025-11 GB</td><td>预售中</td><td>经销商 UniKeys：GB 2025-11-28 至 12-19</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>Neo60 / Neo98</strong></td><td>60% / 98% 套件</td><td style="white-space:nowrap">—</td><td>在售</td><td>官网 Neo 系列常驻，Neo60 收官库存</td></tr>
</table>

### 动态记录
<!-- dynamics:neo:start -->
- 2026-12-21：[Keyboard Stock Tracker — KeebTracker](https://keebtracker.org/stock-tracker)
- 2026-12-20：[KeyPro | Mechanical Keyboard, Keycap, Switch and Keyboard Accessories Store –...](https://keyprokb.com/en)
- 2026-12-13：[磁轴快人一步-淘宝逛一逛](https://guangtao.taobao.com/topic-187100924.html)
- 2026-12-14：[KeyPro | ร้าน Mechanical Keyboard, Keycap, Switch และอุปกรณ์คีย์บอร์ด – Keypro](https://keyprokb.com/)
- 2026-12-08：[Neo75 Cu (FINAL STOCK) – Qwertykeys](https://www.qwertykeys.com/products/neo75cu)
- 2026-12-08：[客制化键盘现货 - Top 100件客制化键盘现货 - 2026年10月更新 - 淘宝Taobao|天猫Tmall](https://www.taobao.com/list/product/%E5%AE%A2%E5%88%B6%E5%8C%96%E9%94%AE%E7%9B%98%E7%8E%B0%E8%B4%A7.htm?sort=sales-des)
- 2026-12-03：[码农静音键盘-淘宝逛一逛](https://guangtao.taobao.com/topic-196866448.html)
- 2026-12-03：[无畏契约磁轴键盘推荐-淘宝逛一逛](https://guangtao.taobao.com/topic-142133950)
- 2026-12-03：建档，资源库初版上线。
<!-- dynamics:neo:end -->

---

## Matrix Lab（Matrix）

<table>
  <tr><td style="white-space:nowrap"><strong>主体</strong></td><td>Matrix Lab，国内高端客制化品牌（约 2020 年起活跃至今）</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>高端限量铝坨坨（Noah / 8XV2.0 等），以社群开团 + geekhack 国际 GB 发售</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>数千元档</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>国内社群开团、geekhack；zFrontier 有历史团帖与晒物</td></tr>
  <tr><td style="white-space:nowrap"><strong>定位</strong></td><td>限量开团 + 高工艺溢价路线，代表作开团即售罄</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://geekhack.org/index.php?topic=102300.250" target="_blank"><strong>Noah</strong></a></td><td>65% 高端套件</td><td style="white-space:nowrap">2020</td><td>绝版</td><td>geekhack IC 阅读 27.6 万次，GB 2020-07-27 开团</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>8XV2.0</strong></td><td>高端套件</td><td style="white-space:nowrap">约2020</td><td>绝版</td><td>B站 2020-09 开箱"开团近半年"，圈内讨论度持续</td></tr>
</table>

### 动态记录
<!-- dynamics:matrix:start -->
- 2026-12-03：建档，资源库初版上线。
<!-- dynamics:matrix:end -->

---

## Undefined Studio（"us"，疑似停运）

<table>
  <tr><td style="white-space:nowrap"><strong>主体</strong></td><td>Undefined Studio（圈内简称"us"），公开信息极少</td></tr>
  <tr><td style="white-space:nowrap"><strong>线索</strong></td><td>微博账号 <a href="https://weibo.com/u/5818773494" target="_blank">UndefinedStudio</a>：2016-01 创建，粉丝约 1.1 万，最后更新停留在 2020-05-05</td></tr>
  <tr><td style="white-space:nowrap"><strong>产品</strong></td><td>公开渠道（搜索引擎 / zFrontier / geekhack）未检索到其键盘套件记录，历史产品名待补充</td></tr>
  <tr><td style="white-space:nowrap"><strong>状态</strong></td><td>⚠️ 疑似停运：微博停更超 6 年，无新品与团帖踪迹；如有产品名 / 团帖线索欢迎补充</td></tr>
</table>

### 动态记录
<!-- dynamics:undefined:start -->
- 2026-12-03：建档，确认公开信息极少、疑似停运。
<!-- dynamics:undefined:end -->

---

## 奶瓶外设工作室

<table>
  <tr><td style="white-space:nowrap"><strong>主体</strong></td><td>奶瓶外设工作室，国内独立客制化卖家，自研套件 + 入门价位档</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>自研套件：Pact80（静电容）/ TKL80（基本全兼容）/ 奶兔60（兼容 GH60 类外壳，三个配列）/ 三模 68 套件</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>入门档：三模 68 限时约 ¥148，奶兔60 福利价约 ¥110</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>小红书为运营主阵地：账号"奶瓶外设"（小红书号 6922622632，粉丝 6356 / 笔记 492，2026-12-03 查）；淘宝店待确认</td></tr>
  <tr><td style="white-space:nowrap"><strong>状态</strong></td><td>✅ 已核实（2026-12-03 经小红书）：活跃中，2026-10 连续更新 3 篇；与菜籽猫定位最接近的对标样本</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>TKL80</strong></td><td>TKL 套件（基本全兼容）</td><td style="white-space:nowrap">2026-10</td><td>在售</td><td>账号 2026-10-28 发布展示</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>Pact80</strong></td><td>静电容套件</td><td style="white-space:nowrap">2026-10</td><td>在售</td><td>账号 2026-10-30 发布"就叫Pact80吧"</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>三模 68 套件</strong></td><td>68 配列三模套件</td><td style="white-space:nowrap">约2026</td><td>在售</td><td>账号 2026-10-26 展示，限时 ¥148</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><strong>奶兔60</strong></td><td>60% 套件（GH60 外壳兼容 / 三配列）</td><td style="white-space:nowrap">2026-06</td><td>在售</td><td>账号 2026-06-10 发布，16 赞（该号互动最高）</td></tr>
</table>

### 动态记录
<!-- dynamics:naiping:start -->
- 2026-12-03：小红书核实完成：账号"奶瓶外设"（小红书号 6922622632，粉丝 6356 / 笔记 492），产品线 Pact80 / TKL80 / 奶兔60 / 三模68，入门价位段，10 月连续更新。
- 2026-12-03：建档，信息待核实。
<!-- dynamics:naiping:end -->


---

<!-- dynamics:naiping:end -->


---

## NNNexus X Lab

<table>
  <tr><td style="white-space:nowrap"><strong>主体</strong></td><td>NNNexus X Lab，国内独立工作室，主理人 Fat；D.CR-8 为首个作品</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>自有铝套件：D.CR-8（跑车结构语言设计：D=Diffuser 扩散器 / CR=Concept Recast 概念重铸）</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>D.CR-8 GB 标准版 2500 元以内（早鸟盲订+现货模式）</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>zFrontier 帖子运营：IC1 2025-07 / IC2 2025-08 / GB 预告 2026-04 / GB 早鸟 2026-12-02</td></tr>
  <tr><td style="white-space:nowrap"><strong>状态</strong></td><td>✅ 已核实（2026-12-08 经 zFrontier GB 帖）：GB 进行中</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px"><img src="/images/kebcircle/dcr8.jpg" width="110"></td><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/J9q0ygv3KAvN" target="_blank"><strong>D.CR-8</strong></a></td><td>80% TKL（F13 / WK·WKL）铝套件，6063+红铜中框选配，Gasket/Top 双结构</td><td style="white-space:nowrap">2500 元以内</td><td style="white-space:nowrap">2026-12-02 GB</td><td>团购中</td><td>zFrontier GB 早鸟 88 人参团；成都 Meetup 实物展出；设计回顾帖 12-07 更新</td></tr>
</table>

### 动态记录
<!-- dynamics:nnnexus:start -->
- 2026-12-08：建档：经 zFrontier GB 帖核实工作室为 NNNexus X Lab（主理人 Fat），D.CR-8 早鸟 GB 开启。
<!-- dynamics:nnnexus:end -->


---

## Buckling 系列

<table>
  <tr><td style="white-space:nowrap"><strong>主体</strong></td><td>个人团·团长 GOING（zFrontier），无官网，石墨表单开团；前作 Buckling 60</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>低价 DIY 套件，黑白灰三色，259 元包邮档</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>zFrontier 开团帖 + 石墨表单</td></tr>
  <tr><td style="white-space:nowrap"><strong>状态</strong></td><td>✅ 已核实（2026-12-08 经 zFrontier）：TKL 版 GB 刚开启（十天）；60/80 系列版本信息待补全</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/JaYKjPrY5LK1" target="_blank"><strong>Buckling 80 TKL / BK80</strong></a></td><td>TKL（F13 WK/WKL）DIY 套件</td><td style="white-space:nowrap">259 包邮</td><td style="white-space:nowrap">2026-12-07 GB</td><td>团购中（十天）</td><td>zFrontier 团长帖；前作 Buckling 60 已截团（80 大配列版 2026-06 开团、11 月发货，归档记录）</td></tr>
</table>

### 动态记录
<!-- dynamics:buckling:start -->
- 2026-12-08：建档：经 zFrontier 团长帖核实为个人团（团长 GOING），BK80 TKL 版 GB 开启。
<!-- dynamics:buckling:end -->


---

## MetaKeebs

<table>
  <tr><td style="white-space:nowrap"><strong>主体</strong></td><td>MetaKeebs，静电容（EC / Topre 类）客制化生态工作室，主理人 Charles（zFrontier @Metakeebs_Charles）</td></tr>
  <tr><td style="white-space:nowrap"><strong>主营</strong></td><td>MetaPulse 生态：静电容 PCB（EM60 / XM60 / XM65）、推杆、轴座（业内首款 Topre 规格全套客制化配件，1u 轴座"饼干"可断裂结构）、胶碗（RS / BS 系列 12-15g）、OEM 卫星轴；EM60% 套件</td></tr>
  <tr><td style="white-space:nowrap"><strong>价格带</strong></td><td>GH60 / Snake60 / Toro60 改装内胆包 399 起（配件包 + PCB 定位板 699）；EM60% 单套件 998 / 带 PCB 1098</td></tr>
  <tr><td style="white-space:nowrap"><strong>渠道</strong></td><td>zFrontier IC/GB 帖 + 石墨表单；QQ 群 1035609046（加群等表单）；淘宝配件直售</td></tr>
  <tr><td style="white-space:nowrap"><strong>合作</strong></td><td>Toro Studio（Snake60 / Toro60）、Kezewa、Sensy、Sebas、Kohaku、+84、825、Float60、Do25 等（MetaPulse 内胆兼容计划）</td></tr>
  <tr><td style="white-space:nowrap"><strong>状态</strong></td><td>✅ 已核实（2026-12-20 经 zFrontier 帖）：EM60 R2 / EM65 早鸟团 2026-12-19 晚 8 点发车，进行中；RS25g / RS35g 胶碗预计 12-25 前后补货上架淘宝</td></tr>
</table>

### 产品列表（按圈内热度排序）

<table>
  <tr><th style="white-space:nowrap">产品</th><th>类型</th><th>价格带</th><th style="white-space:nowrap">上市</th><th>状态</th><th>热度依据（圈内公开信号）</th></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/pvLvVAvRKnjd" target="_blank"><strong>EM60% / EM60 R2 / EM65</strong></a></td><td>60% 静电容套件（HHKB / True HHKB / WK / WKL 面板换配列 · 超大空腔 · 阳极 / 亚克力 / PC / PEI 多材质自选）</td><td style="white-space:nowrap">998 元（带 PCB 1098）</td><td style="white-space:nowrap">2026-12-17 IC → 12-19 GB 早鸟</td><td>团购中</td><td>zFrontier IC 帖 + 早鸟团帖；B 站多 UP 测评（HansLeo / 人皇志鹏等）</td></tr>
  <tr><td style="width:120px;color:#bbb;text-align:center">—</td><td style="white-space:nowrap"><a href="https://www.zfrontier.com/app/flow/0QYZmO0zprPO" target="_blank"><strong>MetaPulse 内胆改装包</strong></a></td><td>GH60 / Snake60 / Toro60 EC 改装全套内胆（配件包 + PCB 定位板）</td><td style="white-space:nowrap">399 起（含 PCB 699）</td><td style="white-space:nowrap">2026 GB</td><td>现货 / 预售</td><td>zFrontier GB 帖；兼容项目持续推进（合作名单见主体表）</td></tr>
</table>

### 动态记录
<!-- dynamics:metakeebs:start -->
- 2026-12-17：[【IC】EM60% From MetaKeebs（静电容套件 · 四配列面板互换 · 多材质自选）](https://www.zfrontier.com/app/flow/ryK3qrBaP3E8)
- 2026-12-19：[EM60 R2 / EM65 早鸟团发车（开团 12-19 · 可选 V2 轴座内胆 · 早鸟免费替换旧版轴座）](https://www.zfrontier.com/app/flow/pvLvVAvRKnjd)
- 2026-12-20：RS25g / RS35g 胶碗预计 12-25 前后补货上架淘宝，XM60 / XM65 PCB 同步；大全套 / 推杆轴座年后补货（品牌方群内通报）
<!-- dynamics:metakeebs:end -->


---

## 收录说明

- 本页由脚本每周一上午自动更新：搜集本周键圈公开动态（新 IC / 开团 GB / 现货发售 / 工作室动态 / 资源库更新），按品牌归类追加到各品牌"动态记录"区；无明确归属的圈层动态归入[圈动态](#圈动态)。
- **团况盘点维护规则**：每周一随脚本核查「团况盘点（IC / GB）」两表——新开团的 IC/GB 帖补入对应表；已截团 / 达标 / 取消的项目移入[截团归档](#截团归档)，确认品牌归属的同步写入品牌区产品档案后从归档移除；状态判定以帖子标题与最新公告字面为准。
- 产品列表按圈内热度排序（开团参与规模 / 二手流通频率 / 社区讨论热度），排序依据逐条标注；淘宝全网精确销量数据需登录态获取，暂未接入；产品配图仅使用可核实归属的官方/经销商产品图，暂无确凿归属图的产品以"—"占位；产品链接均为已验证可达的官网/经销商页或社区帖，淘宝店待确认的品牌暂不挂购链接；上市时间取自官方页 / 开团帖 / 权威聚合站，标"约"为依据公开资料的推断值，标"—"为暂未查到确凿时间。
- 新品牌收录标准：键圈活跃的工作室 / 品牌 / 团长，有可验证的公开信息来源。
- geekhack 链接说明：GH 站点对未登录访客隐藏 IC/GB 板块，直接点开帖会显示「missing or off limits」错误页（形似 404）——链接本身有效，登录 geekhack 账号后可正常查看。
- 更新前会自动执行一致性检查（GitHub main ↔ 线上站点），拉取最新内容后再写入，避免覆盖其他工具维护的页面。
- 品牌索引卡下方为各品牌公开渠道速查：官网 / Discord / QQ 群等群号与邀请链接均取自官方帖（geekhack / zFrontier / 官网）公示，QQ 群号多为帖内车牌未官方认证，加群注意甄别风险；无公开渠道的品牌以"—"标注。

<!-- circle-feed:start -->
## 圈动态

### 动态记录
<!-- dynamics:circle:start -->
- 2026-12-28：[‎《装备前线》App - App Store](https://apps.apple.com/mo/app/%E8%A3%85%E5%A4%87%E5%89%8D%E7%BA%BF/id1476511588)
- 2026-12-24：[【IC-1】Do.25](https://www.zfrontier.com/app/flow/dw1PBBLjXnxd)
- 2026-12-22：[键工坊 Key kobo C.O.L](https://www.zfrontier.com/app/eqp/flows/R5X5GQBV2L4G)
- 2026-12-27：[神说 孩子们不要忘了希腊梦丨Elysium](https://www.zfrontier.com/app/flow/Wv00APMWpRN0)
- 2026-12-26：[【IC】MW Zoltraak](https://www.zfrontier.com/app/flow/mLKpjn5LwAEa)
- 2026-12-28：[[GB] Smurve80 R2 Extra Round | 套件、ISO 来了](https://www.zfrontier.com/app/flow/79zMayOXYLWm)
- 2026-12-24：[【GB】关键状态|缝合者小队 SUTURE UNIT 07，11月30日晚8点发售](https://www.zfrontier.com/app/flow/G7E6PqMY66Ev)
- 2026-12-22：[【GB】Bifrost 80/880终章 - 现货团](https://m.zfrontier.com/app/flow/L1K7xaWdM5ma)
- 2026-12-27：[【GB】JOLLY60现货团购](https://www.zfrontier.com/app/flow/bbWqrp6d7x3X)
- 2026-12-21：[【GB】 Doo & Do.25](https://m.zfrontier.com/app/flow/0KW5QkGJvgM5)
- 2026-12-28：[【GB】PERMECH 折纸100](https://www.zfrontier.com/app/flow/oQgQ03XYpOjo)
- 2026-12-27：[【GB】Class65 V3 : 复古新生](https://www.zfrontier.com/app/flow/Yg9kZ7R90mE8)
- 2026-12-27：[[IC] GMK Wavez R2](https://geekhack.org/index.php?topic=127382.msg3221190)
- 2026-12-22：[[IC] Scarab - 60% WK and HHKB Keyboard Kit](https://geekhack.org/index.php?topic=127425.msg3221458)
- 2026-12-28：[DK764说明书 PDF](https://www.hexgears.com.cn/uploadfile/2026/1106/20261106102722209.pdf)
- 2026-12-28：[XK2109(X5 Pro)插拔版说明书 PDF](https://www.hexgears.com.cn/uploadfile/2026/1106/20261106104428722.pdf)
- 2026-12-28：[SHENZHEN YINCHEN TECHNOLOGY CO., LTD 深圳银宸科技有限公司 PRODUCT CATALOG产品手册](https://device.report/m/ecc34f22048c48857b6db0f3b6016aefb1cd8631bb7987fde91b7ff7b7950bf7.pdf)
- 2026-12-21：[Group Buys and Preorders](https://geekhack.org/index.php?board=70.50&desc&sort=first_post)
- 2026-12-28：[[GB] Keynex Studio NEX40 \| A Cassette-Inspired 40% Keyboard](https://geekhack.org/index.php&topic=127409.0)
- 2026-12-28：[[GB] GMK Arcade - August 3rd 2026](https://geekhack.org/index.php&topic=126958.0)
- 2026-12-28：[[GB] Sagittarius optimized ergo](https://geekhack.org/index.php&topic=109701.0)
- 2026-12-27：[Mechanical keyboard custom For Sale | Buy 1,000+ Mechanical keyboard custom o...](https://www.carousell.sg/mechanical-keyboard-custom/q/)
- 2026-12-25：[Custom mechanical keyboard build For Sale | Buy 1,000+ Custom mechanical keyb...](https://www.carousell.sg/custom-mechanical-keyboard-build/q/)
- 2026-12-23：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica.html?currency=EUR&intention_id=41eb88ea1f0240db93bccf62756c0879&offset=0&site=NL)
- 2026-12-25：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica_67.html?assessmentCompany=true&category=201746301&intention_id=41eb88ea1f0240db93bccf62756c0879)
- 2026-12-26：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica_66.html?category=201929504&currency=EUR&intention_id=41eb88ea1f0240db93bccf62756c0879&site=PT)
- 2026-12-22：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica.html?category=201929504&country=CN&intention_id=9688404acef248e6bdcb820d8a9043ef)
- 2026-12-26：[teclado hotswap de Atacado - Compre os melhores lotes teclado hotswap de atac...](https://portuguese.alibaba.com/wholesale/hotswap-keyboard.html)
- 2026-12-26：[AJazz AK680 - 65% Mechanical Gaming Keyboard Hot-Swap RGB](https://www.alibaba.com/discover/ajazz-ak680_44.html?category=201929504&intention_id=861b90820c1f442b8c391e8d8dd2b6d7)
- 2026-12-27：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica_62.html?category=201746301&intention_id=ba0d1674d188476784226d6fa7ef74c4)
- 2026-12-24：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica.html?categoryId=201929504&country=CN&intention_id=9688404acef248e6bdcb820d8a9043ef)
- 2026-12-26：[[GB] Keynex Studio NEX40 | A Cassette-Inspired 40% Keyboard](https://geekhack.org/index.php?topic=127409.msg3221587)
- 2026-12-22：[HHKB生诞30周年记念。希少な铭木から生まれた特别仕样のキートップを発売 - CNET Japan](https://japan.cnet.com/release/31235272/)
- 2026-12-26：[【键盘快讯】Altar II | 世界上最薄的量产机械键盘](https://www.zfrontier.com/app/flow/N7ZLdR9NbLBX)
- 2026-12-25：[Kailh凯华的微博_新浪新闻](https://www.sina.cn/media/6081543114)
- 2026-12-25：[【新商品】HHKB生诞30周年记念、希少な铭木3种を使用した特别仕样の木制キートップセットが発売 | ウラチェック](https://kcehc.com/2026/12/25/news-hhkb-keytop-30th-anniversary-collaboration)
- 2026-12-23：[[IC] Scarab - 60% WK and HHKB Keyboard Kit](https://geekhack.org/index.php?topic=127425.msg3221490)
- 2026-12-25：[【IC】Neson Design NoryTek 65% - Electronic Medusa](https://geekhack.org/index.php?topic=127387.0%3Bprev_next=next)
- 2026-12-28：[Keyboard Group Buys (2026): 83 Compared from $19](https://keeb-finder.com/keyboards/filter/group-buys)
- 2026-12-28：[iLumKB - KeyAtlas](https://keyatlas.io/vendors/iLumkb)
- 2026-12-28：[GB Project Updates – Bowl Keyboards](https://bowlkeyboards.com/pages/project-updates)
- 2026-12-20：[[GB]超新星Supernova 60%](https://www.zfrontier.com/app/flow/VlByJVEp7ygr)
- 2026-12-21：[【GB】GRIM TKL](https://www.zfrontier.com/app/flow/yjkPyqk3RPEZ)
- 2026-12-21：[【GB】Katina TKL](https://www.zfrontier.com/app/flow/QPm5brY9jZGv)
- 2026-12-22：[zFrontier-Your Key to Unlocking the Final Frontier](https://en.zfrontier.com/?aff=4)
- 2026-12-22：[【GB】NEX40 - 尝试下40吗](https://www.zfrontier.com/app/flow/6NyqGYRx7Kw8)
- 2026-12-21：[装备前线 zFrontier](https://www.zfrontier.com/app)
- 2026-12-20：[[GB]G·WORKS 01: TYPE-70 INFINITE](https://www.zfrontier.com/app/flow/ZR8XdpaYRGrr)
- 2026-12-22：[[IC] RHINO60 Custom Keyboard - JACKY DESIGN](https://geekhack.org/index.php&topic=127131.0)
- 2026-12-22：[[IC] GMK CYL Purple. \| GB October 10 - November 10 2026](https://geekhack.org/index.php&topic=126580.0)
- 2026-12-22：[[IC] GMK CYL Hephaestus](https://geekhack.org/index.php&topic=127114.0)
- 2026-12-22：[[IC] KKB Chocomint (was epbt) \| Novelty hot fixed\|CA vendor confirmed!\|](https://geekhack.org/index.php&topic=116215.0)
- 2026-12-22：[[IC] GMK CYL Zombie - Update - GB in October](https://geekhack.org/index.php&topic=125947.0)
- 2026-12-22：[[IC] GMK CYL OBON \| New Kits](https://geekhack.org/index.php&topic=126920.0)
- 2026-12-22：[[IC] GMK CYL VPE](https://geekhack.org/index.php&topic=126955.0)
- 2026-12-22：[[IC] KeyMaze Eden Sin](https://geekhack.org/index.php&topic=127126.0)
- 2026-12-22：[[IC] DCS Nights](https://geekhack.org/index.php&topic=126959.0)
- 2026-12-22：[[IC] GMK CYL Cleopatra : The Last Pharaoh! GB SOON!](https://geekhack.org/index.php&topic=125747.0)
- 2026-12-22：[[IC] GMK CYL 9_0pcode_0verflow_9](https://geekhack.org/index.php&topic=126539.0)
- 2026-12-22：[[IC] Code:002 TKL Keyboard](https://geekhack.org/index.php&topic=126879.0)
- 2026-12-22：[[IC] GMK Knight](https://geekhack.org/index.php&topic=126906.0)
- 2026-12-22：[[IC] GMK CYL Icon Beige](https://geekhack.org/index.php&topic=125671.0)
- 2026-12-22：[[IC] MW Datenshi](https://geekhack.org/index.php&topic=126968.0)
- 2026-12-22：[[IC] GMK CYL Draco](https://geekhack.org/index.php&topic=127089.0)
- 2026-12-22：[[IC] PBTfans IDOL TENSHI ♥\3](https://geekhack.org/index.php&topic=127113.0)
- 2026-12-22：[[IC] PBTfans Luna](https://geekhack.org/index.php&topic=127059.0)
- 2026-12-22：[[IC] KeyKobo - Retro Red Light \| Tripleshot](https://geekhack.org/index.php&topic=120439.0)
- 2026-12-22：[[IC] SA SAIL R2](https://geekhack.org/index.php&topic=127104.0)
- 2023-07-07：赞   1
- 2023-06-13：237   1253
- 2023-05-26：98   68
- 2023-05-21：66   35
- 2023-05-20：10   13
- 2023-05-20：152   120
- 2023-05-01：48   68
- 2023-04-07：96   85
- 2023-03-25：33   31
- 2026-12-22：[[GB] GMK Distortion - Punk Rock Inspired Keyset](https://geekhack.org/index.php&topic=126849.0)
- 2026-12-22：[[GB] Rukia - polycarb - round 2](https://geekhack.org/index.php&topic=105770.0)
- 2026-12-22：[[GB] Evolv \| Four years later, it's here](https://geekhack.org/index.php&topic=122525.0)
- 2026-12-22：[[GB] Ursus - EC & MX 65% \| GB ending on January 10. (2027)](https://geekhack.org/index.php&topic=127337.0)
- 2026-12-22：[[GB] Last Day to Join Dec 18! DCS Nights \| Collab Board](https://geekhack.org/index.php&topic=127328.0)
- 2026-12-22：[[GB] NP-R - Numpad Retro. UNITS ARE BEING DELIVERED TO VENDORS CH FORWARDERS](https://geekhack.org/index.php&topic=126401.0)
- 2026-12-22：[[GB] GMK CYL Blanks](https://geekhack.org/index.php&topic=127218.0)
- 2026-12-22：[[GB] GMK Denim](https://geekhack.org/index.php&topic=101077.0)
- 2026-12-22：[[GB] F104+SSK+122+62+77+50+Ergo orders now open! Kishsaver+Industrial Model F](https://geekhack.org/index.php&topic=79141.0)
- 2026-12-22：[[GB] DCS Blurplish - 40's Kit \| Group buy live to 12/9/26](https://geekhack.org/index.php&topic=127322.0)
- 2026-12-22：[[GB] GMK CYL Prussian Alert \| Completed](https://geekhack.org/index.php&topic=126687.0)
- 2026-12-22：[[GB] GMK Salamander](https://geekhack.org/index.php&topic=127233.0)
- 2026-12-22：[[GB] MW Meteor Dreams](https://geekhack.org/index.php&topic=126884.0)
- 2026-12-22：[[GB] TMK Alps64 - 60% PCB for Alps](https://geekhack.org/index.php&topic=69740.0)
- 2026-12-22：[[GB] GMK CYL Selene \| Production Complete](https://geekhack.org/index.php&topic=126681.0)
- 2026-12-22：[[GB] GMK CYL Purple. \| MoQ reached!](https://geekhack.org/index.php&topic=127128.0)
- 2026-12-22：[[GB] SA Paperwork - a 40% Keyset](https://geekhack.org/index.php&topic=127326.0)
- 2026-12-22：[[GB] GMK Just Beachy - Now Delivering!](https://geekhack.org/index.php&topic=125359.0)
- 2026-12-22：[[GB] KKB Cobalt - Khor custom cable available!](https://geekhack.org/index.php&topic=127068.0)
- 2026-12-22：[[GB] GMK CYL Zombie](https://geekhack.org/index.php&topic=127320.0)
- 2026-12-21：[Custom Keyboard - Mechanical Keyboards Custom - RGB, Hot Swap](https://www.alibaba.com/discover/mechanical-keyboards-custom_3.html?category=202220243)
- 2026-12-20：[【IC/GB】KoiLab Healer60%正式开团](https://www.zfrontier.com/app/flow/pvE6kRqwl315)
- 2026-12-22：[review](https://kbd.news/column/review/)
- 2026-12-21：[WOOTING满改键盘-WOOTING满改键盘促销价格、WOOTING满改键盘品牌 - 淘宝](https://guangtao.taobao.com/product-6880d3dcb1ff0e579b5f271e00248f4aedcba83ab9745bda3c2f13501fa890bb.html)
- 2026-12-18：[[IC] Horizon TKL](https://www.zfrontier.com/app/flow/nnR3bgnr6Jpv)
- 2026-12-20：[H1s, Obsidians, and more Switch Drama](https://www.theremingoat.com/s/H1s-Obsidians-and-more-Switch-Drama.pdf)
- 2026-12-18：[zFrontier 装备前线](https://www.zfrontier.com/?sort=byReplyTime)
- 2026-12-20：[zFrontier 装备前线](https://www.zfrontier.com/app/?city=144)
- 2026-12-19：[zFrontier 装备前线](https://www.zfrontier.com/?sort=byscor)
- 2026-12-16：[原神](https://m.zfrontier.com/app/tag/4410)
- 2026-12-20：[Seal 80% 客制化键盘套件](https://www.zfrontier.com/app/mch/oNLb3z4Y7WkW)
- 2026-12-16：[【IC】驭光67 送测中](https://www.zfrontier.com/app/flow/EbPz5zdjaJkL)
- 2026-12-20：[G·Works 01: Type-70 Infinite 客制化机械键盘套件](https://www.zfrontier.com/app/mch/lOOxjnOExOqp)
- 2026-12-19：[Matrix](https://www.zfrontier.com/app/brand/6WZ8o1n0wlJG)
- 2026-12-16：[vacant60【IC进度更新】](https://www.zfrontier.com/app/flow/r6vJvVLoqBL6)
- 2026-12-20：[Project Updates](https://en.zfrontier.com/pages/project-updates)
- 2026-12-18：[[GB] NP-R - Numpad Retro. UNITS ARE BEING DELIVERED TO VENDORS CH FORWARDERS](https://geekhack.org/index.php?topic=126401.msg3221262)
- 2026-12-20：[【GB】 Doo & Do.25](https://www.zfrontier.com/app/flow/0KW5QkGJvgM5)
- 2026-12-19：[【GB】GLITTER65 L01-MX 客制化的性能革命 团购有礼](https://www.zfrontier.com/app/flow/X9Yzy8gGbGzl)
- 2026-12-19：[【GB】ZOOM64·混元时代正式开启](https://www.zfrontier.com/app/flow/ZoPyYaz9aYKX)
- 2026-12-19：[[截团提醒] Bone Beat 个性键帽](https://www.zfrontier.com/app/flow/kVq0oLVog6d6)
- 2026-12-19：[指尖秩序，由此掌握 VINTEM75 GB发售通知](https://www.zfrontier.com/app/flow/mjkkmOp5RZ6l)
- 2026-12-14：[【GB】Talia65](https://www.zfrontier.com/app/flow/nGwxdvv7VqMp)
- 2026-12-19：[[截团提醒]Seal80 Nights Edition / SP DCS Nights即将于本周五截团](https://www.zfrontier.com/app/flow/r0QzVxW1OrVJ)
- 2026-12-17：[[GB]Two40](https://www.zfrontier.com/app/flow/0azm16OEgv96)
- 2026-12-16：[【GB】Charybdis轨迹球分体键盘(ZMK/QMK)](https://www.zfrontier.com/app/flow/lnRmazBoQgOY)
- 2026-12-16：[[IC] DCS Sunflower](https://geekhack.org/index.php?topic=127411.msg3221356)
- 2026-12-17：[[IC] Sumo_WKL | 40% keyboard with USB Hub & SD Card Reader (Staggered Renders)](https://geekhack.org/index.php?topic=127336.new%3Btopicseen)
- 2026-12-18：[[IC] Scarab - 60% WK and HHKB Keyboard Kit](https://geekhack.org/index.php?topic=127425.msg3221440)
- 2026-12-20：[XK187(X3)插拔版说明书 PDF](https://www.hexgears.com.cn/uploadfile/2026/1106/20261106104226723.pdf)
- 2026-12-17：[Group Buys and Preorders](https://geekhack.org/index.php?board=70.750&desc&sort=views)
- 2026-12-19：[[GB] Ursus - EC & MX 65% | GB ending on January 10. (2027)](https://geekhack.org/index.php?topic=127337.msg3221452)
- 2026-12-17：[Cornix LP Silver Arrives Early; Black Orders Can Request a Color Change Befor...](https://green-keys.info/en/cornix-lp-silver-restock-20261214/)
- 2026-12-20：[【补货】MirooooLab GREY轴 12月18日(周五) 晚7点补货](https://www.zfrontier.com/app/flow/n8BnjMBnwR1v)
- 2026-12-20：[IQUNIX铝厂键盘-IQUNIX铝厂键盘促销价格、IQUNIX铝厂键盘品牌 - 淘宝](https://guangtao.taobao.com/product-144effec85993573fc09d4424f19f9eb22c9a3c3a373c924a2db42324a018afa.html)
- 2026-12-20：[EV63八宝磁轴键盘-EV63八宝磁轴键盘促销价格、EV63八宝磁轴键盘品牌 - 淘宝](https://guangtao.taobao.com/product-2140714c4d4c0c635d51f2fb83b63f7576ac9e44e31832dd05b1807838f5b67d.html)
- 2026-12-20：[三巨SG75机械键盘RGB三模无线蓝牙热插拔侧刻游戏客制化发光电竞-阿里巴巴](https://detail.1688.com/offer/934686372345.html)
- 2026-12-13：[Gmk87 For Sale | Carousell Singapore](https://www.carousell.sg/gmk87/q/)
- 2026-12-20：[Hammerworks CRP R7 Group Buy – Mechanical Keyboards](https://mechanicalkeyboards.com/collections/hammerworks-crp-r7-group-buy)
- 2026-12-19：[Grossiste fil clavier-Acheter les meilleurs fil clavier lots de la Chine fil ...](https://french.alibaba.com/wholesale/wire-keyboard_99.html?intention_id=a31795294dba47b49de5c68607cac567)
- 2026-12-19：[All'ingrosso assemblea meccanica della tastiera-Acquista i migliori assemblea...](https://italian.alibaba.com/wholesale/mechanical-keyboard-assembly.html)
- 2026-12-20：[New Arrivals - Redragon Keyboard, Mouse, Headset & Accessories – tagged "Keyb...](https://redragonshop.com/collections/new-arrivals/keyboard-type-mechanical)
- 2026-12-17：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica_52.html?currency=EUR&intention_id=41eb88ea1f0240db93bccf62756c0879&site=PT)
- 2026-12-20：[[Group Buy] TKD Cycle8 TKL Mechanical Keyboard Kit – ClickClack](https://clickclack.io/products/tkd-cycle8)
- 2026-12-17：[Grossiste jeu de clavier mécanique 87key-Acheter les meilleurs jeu de clavier...](https://french.alibaba.com/wholesale/mechanical-keyboard-gaming-87key.html)
- 2026-12-17：[Grossiste claviers-Acheter les meilleurs claviers lots de la Chine claviers G...](https://french.alibaba.com/wholesale/keyboards.html)
- 2026-12-19：[Venta al por mayor teclado 87 mecánico-Compra los mejores teclado 87 mecánico...](https://spanish.alibaba.com/wholesale/keyboard-87-mechanical.html)
- 2026-12-14：[MM Studio Class60 V2: ретроклавиатура с соленоидом за $240](https://the-geek.ru/news/mm-studio-class60-v2-klaviatura-solenoid)
- 2026-12-15：[【现货发售】MASS80|触摸屏 + 磁吸面板|05/31下午2点准时发售](https://www.zfrontier.com/app/flow/rVz7GyrrJgaY)
- 2026-12-19：[「客制化键盘丨购买观望」近期值得一看的套件与键帽 2025.3](https://www.zfrontier.com/app/flow/yyk9W6E58OR5)
- 2026-12-20：[STINGA-60 Groupbuy Details](https://singakbd.com/pages/stinga-60)
- 2026-12-20：[Active Keyboard Group Buys - KeyAtlas](https://keyatlas.io/discover/group-buys)
- 2026-12-16：[Rien’s NEX40 puts cassette-deck knobs on a wireless 40% keyboard | Keebpedia](https://keebpedia.com/news/rien-nex40-cassette-keyboard-group-buy)
- 2026-12-13：[OF1 开团预告](https://www.zfrontier.com/app/flow/LOQVgxzgP9Pl)
- 2026-12-20：[Hackaday文章](https://hackaday.com/series_of_posts/keebin-with-kristina/feed/)
- 2026-12-20：[Keyboard Builders' Digest](https://www.kbd.news/)
- 2026-12-16：[Neue High-End-Tastatur mit magnetischen Switches und 8.000Hz Polling enthüllt...](https://www.notebookcheck.com/Neue-High-End-Tastatur-mit-magnetischen-Switches-und-8-000Hz-Polling-enthuellt.1480955.0.html)
- 2026-12-20：[PayPal.Me](https://www.paypal.com/paypalme/dovenyi)
- 2026-12-20：[‎BetterKbd App - App Store](https://apps.apple.com/ge/app/betterkbd/id6817435985)
- 2026-12-20：[CK75机械键盘使用指南 PDF](https://device.report/m/1750150095781f4cb3308564a96f06424bb7207dc52d426f34dc917946463188_optim.pdf)
- 2026-12-20：[FAQ — Mechanical Keyboard Guide | KeebTracker](https://keebtracker.org/faq)
- 2026-12-20：[Monitor Section: Key Tools for Effective Supervision](https://www.kickidler.com/for-it/docs/section-monitor.html)
- 2026-12-20：[Keyboard Tracer-instructie die beschrijft hoe u de keylogger kunt gebruiken](https://keyboardtracer.com/nl/get-started-guide/)
- 2026-12-20：[KeyPresser Кряк Скачать бесплатно [Win/Mac]](https://ddspier.com/wp-content/uploads/2022/06/wanwikt.pdf)
- 2026-12-20：[New Keyboard Projects This Week | KeyAtlas - KeyAtlas](https://keyatlas.io/discover/new-this-week)
- 2026-12-20：[Why Choose Keebdex? - Keebdex](https://keebdex.org/why-choose-keebdex/)
- 2026-12-20：[KeyCravings Artisan Keycaps: Sales](https://keycravings.com/en/sales/)
- 2026-12-20：[Oblotzky Industries - KeyAtlas](https://keyatlas.io/vendors/oblotzky-industries)
- 2026-12-20：[GMK CYL Selene Keycaps](https://www.gmk.net/shop/en/gmk-cyl-selene-keycaps/fptk2463)
- 2026-12-20：[Keycap Group Buys (2026): 13 Compared from $90 | KeebFinder](https://keeb-finder.com/keycaps/filter/group-buys)
- 2026-12-20：[Epomaker HE75 V2 TMR review](https://kbd.news/Epomaker-HE75-V2-TMR-review-2953.html)
- 2026-12-20：[Walarc](https://kbd.news/Walarc-2952.html)
- 2026-12-20：[Lazy Dragon 64](https://kbd.news/Lazy-Dragon-64-2951.html)
- 2026-12-14：[【GB】万象开源，雨之序章—Rainy75 V2](https://www.zfrontier.com/app/flow/OldvXdYqZ63w)
- 2026-12-09：[[IC] RHINO60 Custom Keyboard - JACKY DESIGN](https://geekhack.org/index.php?topic=127131.new%3Btopicseen)
- 2026-12-13：[情报](https://www.zfrontier.com/app/tag/2007)
- 2026-12-14：[IQUNIX镂空铝壳键盘-IQUNIX镂空铝壳键盘促销价格、IQUNIX镂空铝壳键盘品牌 - 淘宝](https://guangtao.taobao.com/product-933eb3e89e4f53bf4896b3fdae8f73f79a2bc53885dd0e8f2cc2700f01158d1f.html)
- 2026-12-14：[WOOTING60HE游戏键盘-WOOTING60HE游戏键盘促销价格、WOOTING60HE游戏键盘品牌 - 淘宝](https://guangtao.taobao.com/product-af339aaa1d903a2cd814f4ffcfa40e73c9a765a0bc3c3c7a10a6c98bb343e440.html)
- 2026-12-13：[Venta al por mayor rey teclado mecánico-Compra los mejores rey teclado mecáni...](https://spanish.alibaba.com/wholesale/king-mechanical-keyboard.html)
- 2026-12-10：[Grossiste clavier filaire-Acheter les meilleurs clavier filaire lots de la Ch...](https://french.alibaba.com/wholesale/wired-keyboard_4.html)
- 2026-12-12：[外设硬件 NGA玩家社区 NGA玩家社区](https://bbs.nga.cn/thread.php?fid=773&nounion=1&order_by=postdatedesc&page=2)
- 2026-12-14：[archive](https://kbd.news/archive/)
- 2026-12-14：[switches](https://kbd.news/switch/)
- 2026-12-07：[IC开启炫彩缤纷COLORS 104% (配列通关计划)](https://www.zfrontier.com/app/flow/kwZoqPZXJQMv)
- 2026-12-09：[[IC] iNN Annex 1 Katina TKL](https://www.zfrontier.com/app/flow/vyPNl5qbZqQL)
- 2026-12-12：[从0.01到MelGeek|磁轴之前，那些被时间掩埋的客制化往事](https://www.zfrontier.com/app/flow/L8kgY3YqMaGK)
- 2026-12-09：[【GB】Veil/纱 65%](https://www.zfrontier.com/app/flow/zV97vGoKnE8q)
- 2026-12-12：[[IC-1]你的配列，自己定义 - 「MOD」模块化键盘](https://www.zfrontier.com/app/flow/X9xJmbAAYXyk)
- 2026-12-14：[zFrontier 装备前线](https://zfrontier.com)
- 2026-12-13：[【IC】FAIZ 65 套件](https://www.zfrontier.com/app/flow/5BZMQ8dxdABV)
- 2026-12-14：[MYKB | zFrontier 装备前线](https://www.zfrontier.com/mykb/editor)
- 2026-12-13：[[选色 & GB预告] Horizon TKL](https://www.zfrontier.com/app/flow/PlR9qmzxRPO1)
- 2026-12-14：[Grand TKL 客制化机械键盘套件](https://www.zfrontier.com/app/mch/oepby9k4aVaP)
- 2026-12-13：[[GB] Horizon TKL](https://www.zfrontier.com/app/flow/BXN9nQLn36Yr)
- 2026-12-13：[【GB】FOXORA Sunday 98|全铝三模98配列|9.4 20:00正式开团](https://www.zfrontier.com/app/flow/rEW81qQly7B3)
- 2026-12-09：[Akuma60的预购团](https://www.zfrontier.com/app/flow/BQq6Wl9JlwOV)
- 2026-12-14：[【GB】再一次的初见——1TAP R60](https://m.zfrontier.com/app/flow/ZNvbjBLa9E0y)
- 2026-12-13：[【GB】DIFFUSE 方向键|阳极版截团 & 喷涂定制版开启](https://www.zfrontier.com/app/flow/6AmBXRjJV7V6)
- 2026-12-13：[「GB」Chamber TKL键盘套件](https://www.zfrontier.com/app/flow/JVMWP7XAWPpg)
- 2026-12-12：[【GB现货团】折纸100 大配列套件（截团 10-07 · 预计10月底出货）](https://www.zfrontier.com/app/flow/ywBAonGbpdWd)
- 2026-12-12：[桌面部落 VINTEM75 三模机械键盘套件](https://www.zfrontier.com/app/eqp/RwxeGLoy5DO1)
- 2026-12-10：[【GB】关键状态|白色原型机 WHITE PROTOTYPE](https://www.zfrontier.com/app/flow/B80JBQZNQ3w8)
- 2026-12-11：[【GB】Dimension tkl —— 在另一个次元重逢](https://www.zfrontier.com/app/flow/ggqQMod1ONwy)
- 2026-12-13：[【GB】UNIX 1970S 复古客制化套件](https://www.zfrontier.com/app/flow/k9nZLopk5Xy7)
- 2026-12-12：[【GB】K80CU 全红铜键盘限量团](https://www.zfrontier.com/app/flow/ypvGbZ7BwRdJ)
- 2026-12-14：[【GB】团购延期 NEX40 | 40% keyboard | Tape Radio](https://www.zfrontier.com/app/flow/RKnbNKw77LBM)
- 2026-12-09：[【GB】Jahre 65%](https://www.zfrontier.com/app/flow/Ow1m7MavxRZw)
- 2026-12-13：[【GB】春日80 | 但远山长 云山乱 晓山青 【三团启动】](https://www.zfrontier.com/app/flow/mG397JQ60Br5)
- 2026-12-12：[【GB】Key Boy Advance](https://www.zfrontier.com/app/flow/mPOwn07p9grZ)
- 2026-12-13：[【GB】 KBS OINN 65](https://www.zfrontier.com/app/flow/O5akVYxanVq3)
- 2026-12-11：[【GB】叠影截团提醒-限时优惠返场别错过!](https://www.zfrontier.com/app/flow/dwq1JBXdzE6m)
- 2026-12-13：[【GB】MASS80|触摸屏 + 磁吸面板|12/23下午2点准时发售](https://www.zfrontier.com/app/flow/wEb09zLRWQpv)
- 2026-12-14：[[GB] READY PLAYER 75% 开启团购](https://www.zfrontier.com/app/flow/QZWBaXBxvAkk)
- 2026-12-14：[【GB】Wind-bonre60](https://www.zfrontier.com/app/flow/KobaOnKbaGqP)
- 2026-12-09：[【IC】Neson Design NoryTek 65% - Electronic Medusa](https://geekhack.org/index.php?topic=127387.msg3221239)
- 2026-12-14：[XK187(X3)说明书 PDF](https://www.hexgears.com.cn/uploadfile/2026/1106/20261106104504126.pdf)
- 2026-12-14：[MINI60 三模磁轴键盘 Tri-Mode Magnetic Switch Keyboard](https://aula2026.obs.cn-south-1.myhuaweicloud.com/pdf/MINI%2060%20HE%20%E4%B8%89%E6%A8%A1%E7%A3%81%E8%BD%B4%E9%94%AE%E7%9B%98-%E8%AF%B4%E6%98%8E%E4%B9%A6%E7%94%B5%E5%AD%90%E7%89%88.pdf)
- 2026-12-14：[OTD 360 Corsa Plate and PCB Recreation](https://digitalcommons.calpoly.edu/cgi/viewcontent.cgi?params=/context/cpesp/article/1301/&path_info=OTD_360_Corsa_Plate_and_PCB_Recreation.pdf)
- 2026-12-14：[Diseño de un teclado mecánico de alta gama](https://riunet.upv.es/server/api/core/bitstreams/2c53653d-08b8-4641-96e0-cd74c2e48d2f/content)
- 2026-12-14：[DK746说明书](https://www.hexgears.com.cn/uploadfile/2026/1106/20261106104341476.pdf)
- 2026-12-14：[DESIGNING A CUSTOM GMK-KEYCAP SET GUIDELINES](https://www.gmk.net/fileadmin/user_upload/faq/Guidelines_for_Custom_GMK_Keycap_Set_14.pdf)
- 2026-12-08：[[GB] DCS Blurplish - 40's Kit | Group buy live to 12/9/26](https://geekhack.org/index.php?topic=127322.0)
- 2026-12-10：[[GB] GMK Distortion - Punk Rock Inspired Keyset](https://geekhack.org/index.php?topic=126849.msg3221267)
- 2026-12-14：[DigitalCommons@CalPoly文章](https://digitalcommons.calpoly.edu/cgi/viewcontent.cgi?article=1301&context=cpesp)
- 2026-12-14：[Group Buy Tracker — KeebTracker](https://keebtracker.org/group-buys)
- 2026-12-14：[KeyPro | Mechanical Keyboard, Keycap, Switch and Keyboard Accessories Store –...](https://keyprokb.com/en)
- 2026-12-14：[80配列客制化键盘-80配列客制化键盘促销价格、80配列客制化键盘品牌 - 淘宝](https://guangtao.taobao.com/product-d38b90b300a4d43dcaa9cb69fd83a3a2fe418c8a88fd0eecdd5016a9c08ac4cc.html)
- 2026-12-14：[アップデート状况](https://shop.yushakobo.jp/en/pages/updates)
- 2026-12-14：[ROG影魔磁轴键盘-淘宝逛一逛](https://guangtao.taobao.com/topic-187900269)
- 2026-12-14：[[Group Buy] Class 100 Barebone kit](https://coffeekeys.eu/products/group-buy-class100)
- 2026-12-11：[Grossiste clavier mécanique gris gris-Acheter les meilleurs clavier mécanique...](https://french.alibaba.com/wholesale/grey-gray-mechanical-keyboard_63.html)
- 2026-12-14：[[Group Buy] DCS Olivetti](https://ilumkb.com/products/group-buy-dcs-olivetti)
- 2026-12-14：[Keygeek Muse Switch Review -ThereminGoat, 02/15/2026](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/6991f832b477a47dd1df0f8e/1771173938152/Keygeek+Muse+Switch+Review.pdf)
- 2026-12-09：[Grossiste clavier k87-Acheter les meilleurs clavier k87 lots de la Chine clav...](https://french.alibaba.com/wholesale/k87-keyboard.html)
- 2026-12-11：[Comfortable Wholesale stock tkl keyboard For Home, Office And Gaming Use - Al...](https://www.alibaba.com/showroom/stock-tkl-keyboard.html)
- 2026-12-07：[Mechanical Keyboard - RGB Backlit Hot-Swappable 60%](https://www.alibaba.com/discover/keyboard-mechanica_55.html?currency=INR&intention_id=41eb88ea1f0240db93bccf62756c0879&offset=0&site=IN)
- 2026-12-11：[Venta al por mayor zuoya teclado mecánico-Compra los mejores zuoya teclado me...](https://spanish.alibaba.com/wholesale/mechanical-keyboard-zuoya.html)
- 2026-12-13：[Comfortable Wholesale ek 68 keyboard For Home, Office And Gaming Use - Alibab...](https://www.alibaba.com/showroom/ek-68-keyboard.html)
- 2026-12-14：[Katina TKL Landing](https://innstudio.net/pages/katina-tkl-landing)
- 2026-12-12：[Beacon X1 TKL opens for limited pre-order with dual displays | Keebpedia](https://keebpedia.com/news/clickclack-beacon-x1-tkl-preorder)
- 2026-12-14：[Katina TKL 落地页](https://innstudio.net/zh/pages/katina-tkl-landing)
- 2026-12-14：[大文豪 75 | Oddity Store](https://odditystoreofficial.com/products/great-writer-75-cn)
- 2026-12-12：[ATK科技的微博_新浪新闻](https://www.sina.cn/media/7900349881)
- 2026-12-13：[【GB】疾速落地!MOK AIR|75%紧凑配列矮轴套件](https://www.zfrontier.com/app/flow/N36XNLZQqYag)
- 2026-12-14：[Model 100 Kickstarter coming June 29th – Keyboardio](https://shop.keyboard.io/blogs/news/model-100-kickstarter-coming-june-29th)
- 2026-12-14：[Veil系列:65%](https://innstudio.net/zh/pages/veil-series-65)
- 2026-12-11：[[IC]Bella-你的第一把高端直列分体键盘](https://www.zfrontier.com/app/flow/YVOOxAZz3dGp)
- 2026-12-14：[Alice In Wonderland Paper Dolls Through An All New](https://test.post-gazette.com/files/Resources/Documents/Alice_In_Wonderland_Paper_Dolls_Through_An_All_New.pdf)
- 2026-12-14：[Лебовски мех. гайд v1.65 | VK](https://vk.com/@askent-mechguide?anchor=mass-market-klaviatury)
- 2026-12-11：[声动次元，键启新章:黑料社-今日黑料独家爆料正能量X歌行宇宙X87系列联名键盘将于2026年12月11日开启预售 - 资讯频道_中国档案资讯网](http://www.zgdazxw.com.cn/fjsa/20261103031626-85722812931.html)
- 2026-12-14：[哔哩哔哩AKKO 初音未来演唱会联名三模键盘无线蓝牙电竞办公通用-淘宝网](https://pcdetail.taobao.com/L2tLdE5Pcm1TK0hQQ3ozTDZ1VDhBUT09.html)
- 2026-12-12：[【IC】Kurisu TKL](https://www.zfrontier.com/app/flow/q5NKqbYxog3x)
- 2026-12-11：[【IC】彩虹糖键帽即将开团 1.8mm加厚pbt（开团 01-08）](https://www.zfrontier.com/app/flow/adlRGN5oMXpE)
- 2026-12-08：[Twin双生键盘](https://www.zfrontier.com/app/eqp/0E8Wa4Ne349g)
- 2026-12-09：[【IC】Ripple/涟漪 & 60% 机械套件/可替换门牙](https://www.zfrontier.com/app/flow/qEr7ldZKpx3x)
- 2026-12-09：[[IC] GMK Wavez R2](https://geekhack.org/index.php?topic=127382.msg3221188)
- 2026-12-14：[Keyboard Builders' Digest](https://kbd.news/)
- 2026-12-14：[ほぼ週刊キーボードニュース](https://www.kbdnews.jp/)
- 2026-12-07：[Best-selling keyboard switches of November 2026](https://kbd.news/Best-selling-keyboard-switches-of-November-2026-2945.html)
- 2026-12-14：[Keyboard Finder Quiz — What Mechanical Keyboard Should I Get? | KeebTracker](https://keebtracker.org/keyboard-quiz)
- 2026-12-14：[Keyboard Price History Tracker — KeebTracker](https://keebtracker.org/price-history)
- 2026-12-14：[Switch Comparison Tool — Compare Mechanical Keyboard Switches Side-by-Side | ...](https://keebtracker.org/switch-compare)
- 2026-12-14：[‎KeebVault App - App Store](https://apps.apple.com/ge/app/keebvault/id6761389907)
- 2026-12-14：[A Design, Tests and Considerations for Improving Keystroke and Mouse Loggers](https://ritter.ist.psu.edu/ist521/papers/morganCPR13.pdf)
- 2026-12-14：[KeycapLendar](https://keycaplendar.firebaseapp.com/)
- 2026-12-14：[KTechs - KeyAtlas](https://keyatlas.io/vendors/ktechs)
- 2026-12-14：[Keycap Group Buys – CannonKeys](https://cannonkeys.com/collections/keycap-group-buys)
- 2026-12-14：[Calendar - KeyAtlas](https://keyatlas.io/calendar)
- 2026-12-14：[KeyCapsules](https://www.gloriousgaming.com/pages/keycapsules)
- 2026-12-14：[singakbd](https://singakbd.com/)
- 2026-12-14：[Keypora Group Buy 2022 — Alpha Keycaps](https://alphakeycaps.com/groupbuy2022)
- 2026-12-14：[Ceremony keycaps by Milktooth](https://kbd.news/Ceremony-keycaps-by-Milktooth-2948.html)
- 2026-12-14：[AŌNAMI](https://kbd.news/A-NAMI-2947.html)
- 2026-12-14：[Cornison](https://kbd.news/Cornison-2946.html)
- 2026-12-14：[keycaplendar](https://keycaplendar.com/)
- 2026-12-14：[Contact us](https://keycaplendar.com/contact)
- 2026-12-14：[Discover features](https://keycaplendar.com/image)
- 2026-12-07：[从0.01到MelGeek|磁轴之前，那些被时间掩埋的客制化往事](https://www.zfrontier.com/app/flow/L8kgY3YqMaGK)
- 2026-12-08：[【IC】Dimension tkl —— 我对被客户选择感到荣幸](https://www.zfrontier.com/app/flow/oGmK3yKnmaEO)
- 2026-12-04：[[IC-1]你的配列，自己定义 - 「MOD」模块化键盘](https://www.zfrontier.com/app/flow/X9xJmbAAYXyk)
- 2026-12-03：[[IC] 启65 - 闲聊以及更新](https://www.zfrontier.com/app/flow/M7jjlxRR3oyY)
- 2026-12-06：[[IC]Seal80% & Separation80% 左右互搏](https://www.zfrontier.com/app/flow/AWRWqrPrVQQA)
- 2026-12-07：[zFrontier 装备前线](https://www.zfrontier.com/?sort=dealpos)
- 2026-12-08：[客制化键盘观望](https://www.zfrontier.com/app/flow/aVx0Aq5EL6pE)
- 2026-12-08：[Typface Kafka 磁轴客制化键盘](https://www.zfrontier.com/app/mch/1XW9wXw7ZGmV)
- 2026-12-08：[[定金] Grand TKL 客制化机械键盘套件](https://www.zfrontier.com/app/mch/lVbV4kWA6wWa)
- 2026-12-06：[【进展汇报】白色原型机键帽|官网新图与套装展示，预计12月15日GB](https://www.zfrontier.com/app/flow/AnKzPw6KWwno)
- 2026-12-05：[新的60键盘已经出现🔥🦾](https://m.zfrontier.com/app/flow/anvy5oKqpZl6)
- 2026-12-07：[[GB]VisionDN87 套件|机械/磁轴](https://www.zfrontier.com/app/flow/v6g73a0oY5Bj)
- 2026-12-06：[Akuma60的预购团](https://www.zfrontier.com/app/flow/BQq6Wl9JlwOV)
- 2026-12-06：[【GB】DIFFUSE 方向键|阳极版截团 & 喷涂定制版开启](https://www.zfrontier.com/app/flow/6AmBXRjJV7V6)
- 2026-12-05：[怎么能做到又大又小的?| ZM50【GB代发】](https://www.zfrontier.com/app/flow/vm75qdRzr01j)
- 2026-12-08：[【GB】FOXORA Sunday 98|全铝三模98配列|9.4 20:00正式开团](https://www.zfrontier.com/app/flow/rEW81qQly7B3)
- 2026-12-08：[【GB】DOCK77:不一样的模块化](https://www.zfrontier.com/app/flow/0KxdmMA11z53)
- 2026-12-07：[「GB」Chamber TKL键盘套件](https://www.zfrontier.com/app/flow/JVMWP7XAWPpg)
- 2026-12-08：[【GB 团购开启】Linedge 65% - 圆润时代的锐利异类](https://www.zfrontier.com/app/flow/Yy8VABwAoZ01)
- 2026-12-08：[[GB] Horizon TKL](https://www.zfrontier.com/app/flow/BXN9nQLn36Yr)
- 2026-12-04：[【GB】Bifrost 80/880终章 - 现货团](https://www.zfrontier.com/app/flow/L1K7xaWdM5ma)
- 2026-12-05：[[GB]Seal 80% 开启团购](https://www.zfrontier.com/app/flow/ag7QjLJoEyQd)
- 2026-12-02：[[选色 & GB预告] Horizon TKL](https://www.zfrontier.com/app/flow/PlR9qmzxRPO1)
- 2026-12-06：[[GB] PAPER 65 开启团购](https://www.zfrontier.com/app/flow/lJ7EBYXMKMVo)
- 2026-12-02：[【GB】Jahre 65%](https://www.zfrontier.com/app/flow/Ow1m7MavxRZw)
- 2026-12-08：[【GB】MASS80|触摸屏 + 磁吸面板|12/23下午2点准时发售](https://www.zfrontier.com/app/flow/wEb09zLRWQpv)
- 2026-12-05：[【GB】UNIX 1970S 复古客制化套件](https://www.zfrontier.com/app/flow/k9nZLopk5Xy7)
- 2026-12-08：[(GB)TECH-80 TKL](https://www.zfrontier.com/app/flow/YVEBGvnqNqz0)
- 2026-12-08：[【GB】 KBS OINN 65](https://www.zfrontier.com/app/flow/O5akVYxanVq3)
- 2026-12-03：[[IC] RHINO60 Custom Keyboard - JACKY DESIGN](https://geekhack.org/index.php?topic=127131.msg3220857)
- 2026-12-03：[[IC] GMK CYL nuSignal (Blue on Black) | Alt Mod Compromise](https://geekhack.org/index.php?topic=127283.msg3221166)
- 2026-12-08：[OTD 360 Corsa Plate and PCB Recreation](https://core.ac.uk/download/pdf/219379706.pdf)
- 2026-12-08：[Diseño de un teclado mecánico de alta gama](https://riunet.upv.es/server/api/core/bitstreams/2c53653d-08b8-4641-96e0-cd74c2e48d2f/content)
- 2026-12-08：[DESIGNING A CUSTOM GMK-KEYCAP SET GUIDELINES](https://www.gmk.net/fileadmin/user_upload/faq/Guidelines_for_Custom_GMK_Keycap_Set_14.pdf)
- 2026-12-08：[K98PRO Mechanical keyboard](https://static.lingbaoes.com/static/pdf/2026-0415-174457-2980.pdf)
- 2026-12-08：[K98机械键盘使用说明书](https://officialapi.lingbaoes.com/static/pdf/2026-0415-174505-4633.pdf)
- 2026-12-08：[K68Tri-mode Magnetic Switch Keyboard三模磁轴键盘 User manual使用说明书](https://static.lingbaoes.com/static/pdf/2026-0901-094415-4886.pdf)
- 2026-12-03：[[IC] Ursus - EC & MX 65% | GB on November 25. (Group Buy Live)](https://geekhack.org/index.php?topic=125225.msg3221011)
- 2026-12-08：[“Enjoy your feeling”: A media archeology of material publics](https://www.sci-hub.ru/download/2024/6502/113fba28ab86cd050c7a3901a45c2cc0/bassett2017.pdf)
- 2026-12-08：[Holy Panda X Mechanical Keyboard Switches Review](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/621e2777a55b5003cbfeebc6/1646143352154/Holy+Panda+X+Switch+Review.pdf)
- 2026-12-08：[Mechanical Keyboard Switch Trivia](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/60a124607ee41519d11b137c/1621173345312/25+Switch+Details+You+May+Not+Know.pdf)
- 2026-12-05：[桌面部落 VINTEM75 三模机械键盘套件](https://www.zfrontier.com/app/eqp/RwxeGLoy5DO1)
- 2026-12-08：[Group Buy Tracker — KeebTracker](https://keebtracker.org/group-buys)
- 2026-12-08：[Keychron Q2 QMK Custom Mechanical Keyboard](https://www.keychron.com/products/keychron-q2-qmk-custom-mechanical-keyboard)
- 2026-12-08：[Group Buy – ClickClack](https://clickclack.io/collections/groupbuy)
- 2026-12-07：[Ergonomic Wholesale 1 keyboard 2 pcs For Long Hours With The Computer - Aliba...](https://www.alibaba.com/trends/1-keyboard-2-pcs.html?categoryId=708024&currency=USD&offset=0&site=US)
- 2026-12-08：[Keygeek Muse Switch Review -ThereminGoat, 02/15/2026](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/6991f832b477a47dd1df0f8e/1771173938152/Keygeek+Muse+Switch+Review.pdf)
- 2026-12-06：[Groothandel mechanische keyboarding -Koop beste mechanische keyboarding parti...](https://dutch.alibaba.com/wholesale/mechanical-keyboarding.html)
- 2026-12-06：[Comfortable Wholesale keyboars For Home, Office And Gaming Use - Alibaba.com](https://www.alibaba.com/trends/keyboars.html)
- 2026-12-06：[Grossiste clavier mécanique mx-Acheter les meilleurs clavier mécanique mx lot...](https://french.alibaba.com/wholesale/mx-mechanical-keyboard.html)
- 2026-12-06：[Venta al por mayor teclado mecánico 84-Compra los mejores teclado mecánico 84...](https://spanish.alibaba.com/wholesale/keyboard-mechanical-84.html)
- 2026-12-08：[Katina TKL 落地页](https://innstudio.net/zh/pages/katina-tkl-landing)
- 2026-12-07：[九灄的微博](https://m.weibo.cn/detail/5373303968762291)
- 2026-12-04：[IT之家的微博](https://m.weibo.cn/detail/5372450789654656)
- 2026-12-08：[Katina TKL Landing](https://innstudio.net/pages/katina-tkl-landing)
- 2026-12-06：[【GB】Vision75 副屏客制化键盘给你带来不一样的桌面体验](https://www.zfrontier.com/app/flow/P7YMGVkxWvdG)
- 2026-12-06：[设计背后 | D.CR-8 从跑车结构语言到客制化键盘的完整回顾](https://www.zfrontier.com/app/flow/3E3rd9GVL99A)
- 2026-12-08：[Veil系列:65%](https://innstudio.net/zh/pages/veil-series-65)
- 2026-12-07：[【IC】Kurisu TKL](https://www.zfrontier.com/app/flow/q5NKqbYxog3x)
- 2026-12-05：[迈从K99 V3旗舰客制化键盘“桃啵啵”“芋啵啵”开售，首发359元_IT之家](http://m.toutiao.com/group/7715788687363047979/)
- 2026-12-08：[哔哩哔哩AKKO 初音未来演唱会联名三模键盘无线蓝牙电竞办公通用-淘宝网](https://pcdetail.taobao.com/L2tLdE5Pcm1TK0hQQ3ozTDZ1VDhBUT09.html)
- 2026-12-04：[【IC】Ripple/涟漪 & 60% 机械套件/可替换门牙](https://www.zfrontier.com/app/flow/qEr7ldZKpx3x)
- 2026-12-08：[Keyreative - KeyAtlas](https://keyatlas.io/vendors/keyreative)
- 2026-12-07：[Twin双生键盘](https://www.zfrontier.com/app/eqp/0E8Wa4Ne349g)
- 2026-12-04：[迈从K99 V3旗舰客制化键盘新增“桃啵啵”“芋啵啵”配色，首发359元_IT之家](http://m.toutiao.com/group/7715374004478935562/)
- 2026-12-08：[About KeebTracker — Mechanical Keyboard Stock Tracker](https://keebtracker.org/about)
- 2026-12-08：[Keyboard Tracer instruction describing how to start to use the key logger](https://keyboardtracer.com/get-started-guide/)
- 2026-12-08：[Keyboard Price History Tracker — KeebTracker](https://keebtracker.org/price-history)
- 2026-12-08：[⌨️ Key Smash Tracker](https://keysmash.berrry.app/)
- 2026-12-08：[Conecte el keylogger en serie entre el teclado y el ordenador](https://keelog.com/files/KeyGrabberPicoQuickStartEs.pdf)
- 2026-12-08：[Keebdex: Artisan Keycaps, Keysets, and Keyboards](https://keebdex.org/)
- 2026-12-08：[Keyboard Finder Quiz — What Mechanical Keyboard Should I Get? | KeebTracker](https://keebtracker.org/keyboard-quiz)
- 2026-12-08：[KeycapLendar](https://keycaplendar.firebaseapp.com/statistics)
- 2026-12-08：[Buy GMK keycaps | Exclusive Keycap Group Buys](https://www.gmk.net/shop/en/group-buys/?p=-2026)
- 2026-12-08：[GMK Selene Group Buy](https://mechanicalkeyboards.com/collections/GMK-Selene-Group-Buy)
- 2026-12-08：[GMK Selene Cherry Profile Double Shot ABS Keycap Set Group Buy](https://mechanicalkeyboards.com/products/GMK-Selene-Cherry-Profile-Double-Shot-ABS-Keycap-Set-Group-Buy)
- 2026-12-08：[Best-selling keyboard switches of November 2026](https://kbd.news/Best-selling-keyboard-switches-of-November-2026-2945.html)
- 2026-12-08：[Womier WD75 HE review](https://kbd.news/Womier-WD75-HE-review-2944.html)
- 2026-12-08：[Behind the scenes 219](https://kbd.news/Behind-the-scenes-219-2942.html)
- 2026-12-08：[Contact us](https://keycaplendar.com/contact)
- 2026-12-08：[Discover features](https://keycaplendar.com/image)
- 2026-12-08：[View all](https://keycaplendar.com/image)
- 2026-12-02：[从0.01到MelGeek|磁轴之前，那些被时间掩埋的客制化往事](https://www.zfrontier.com/app/flow/L8kgY3YqMaGK)
- 2026-11-30：[EM-01 银蓝金属](https://m.zfrontier.com/app/flow/mVwYGwVX1vG8)
- 2026-11-26：[TUTKEYS TUT x Sensy Record 记录](https://m.zfrontier.com/app/eqp/flows/nPANKG5NowkM)
- 2026-11-30：[学习笔记](https://m.zfrontier.com/app/tag/2004?guideWikiId=bLdR9RW2led0)
- 2026-12-01：[[IC-1]你的配列，自己定义 - 「MOD」模块化键盘](https://www.zfrontier.com/app/flow/X9xJmbAAYXyk)
- 2026-12-03：[zFrontier 装备前线](https://www.zfrontier.com/)
- 2026-12-01：[[IC] 启65 - 闲聊以及更新](https://www.zfrontier.com/app/flow/M7jjlxRR3oyY)
- 2026-12-02：[[GB]VisionDN87 套件|机械/磁轴](https://www.zfrontier.com/app/flow/v6g73a0oY5Bj)
- 2026-12-03：[[定金] Grand TKL 客制化机械键盘套件](https://www.zfrontier.com/app/mch/lVbV4kWA6wWa)
- 2026-11-28：[【团购】Dia by NoNumbers 60%套件](https://m.zfrontier.com/app/flow/LLY15OVKZQVw)
- 2026-12-03：[[GB]Seal80 Dolch Edition](https://m.zfrontier.com/app/flow/0wgxAndm5Bz8)
- 2026-12-03：[Akuma60的预购团](https://www.zfrontier.com/app/flow/BQq6Wl9JlwOV)
- 2026-12-01：[(有抽奖)汇报原创细黑线盲订团进度情报非复刻,还有关于某人所做之事的回应](https://m.zfrontier.com/app/flow/XMBdyA8Xb67A)
- 2026-12-03：[【GB 团购开启】Linedge 65% - 圆润时代的锐利异类](https://www.zfrontier.com/app/flow/Yy8VABwAoZ01)
- 2026-11-30：[[选色 & GB预告] Horizon TKL](https://www.zfrontier.com/app/flow/PlR9qmzxRPO1)
- 2026-12-03：[[GB] Horizon TKL](https://www.zfrontier.com/app/flow/BXN9nQLn36Yr)
- 2026-12-03：[【GB】Syrin TKL 准现货发售](https://m.zfrontier.com/app/flow/xW6BVXqmA9lp)
- 2026-11-29：[[GB重大更新]SENSY工作室开放日回顾& Seal 80%延长团购](https://m.zfrontier.com/app/flow/OwV8wyRwoYgw)
- 2026-12-02：[[GB] - Ore 60%](https://www.zfrontier.com/app/flow/LZYoA71gdNEw)
- 2026-11-29：[【GB】Buckling 80/终于来到的大配列](https://www.zfrontier.com/app/flow/JaYKjPrY5LK1)
- 2026-11-29：[[GB] PAPER 65 开启团购](https://www.zfrontier.com/app/flow/lJ7EBYXMKMVo)
- 2026-11-27：[[IC] Sumo_WKL | 40% keyboard with USB Hub & SD Card Reader (Staggered Renders)](https://geekhack.org/index.php?topic=127336.msg3221077)
- 2026-12-01：[MelGeek launches MADE90 keyboard with 8000Hz polling, Codex integration & AI ...](https://www.gizmochina.com/2026/12/01/melgeek-made90-keyboard-launched-specs-price/)
- 2026-12-03：[DESIGNING A CUSTOM GMK-KEYCAP SET GUIDELINES](https://www.gmk.net/fileadmin/user_upload/faq/Guidelines_for_Custom_GMK_Keycap_Set_14.pdf)
- 2026-12-03：[Diseño de un teclado mecánico de alta gama](https://riunet.upv.es/server/api/core/bitstreams/2c53653d-08b8-4641-96e0-cd74c2e48d2f/content)
- 2026-11-27：[[GB] Ursus - EC & MX 65% | GB on November 25. (Group Buy Live)](https://geekhack.org/index.php?topic=127337.msg3221010)
- 2026-12-03：[[IC] Ursus - EC & MX 65% | GB on November 25. (Group Buy Live)](https://geekhack.org/index.php?topic=125225.msg3221011)
- 2026-12-03：[“Enjoy your feeling”: A media archeology of material publics](https://www.sci-hub.ru/download/2024/6502/113fba28ab86cd050c7a3901a45c2cc0/bassett2017.pdf)
- 2026-12-02：[【GB】CYBERBOARD R6:东半球第二款支持 AI 的客制化键盘](https://www.zfrontier.com/app/flow/Xy8oYAyJJKwJ)
- 2026-12-03：[磁轴键盘满改-淘宝逛一逛](https://guangtao.taobao.com/topic-196943565)
- 2026-12-03：[Wooting满改即战-淘宝逛一逛](https://guangtao.taobao.com/topic-175511079.html)
- 2026-12-03：[[Group Buy] Do.25 Keyboard Kit](https://en.zfrontier.com/products/do25-keyboard-kit)
- 2026-12-03：[GDK Lab DK1-60 Barebones 60% Hotswap Wireless DIY Keyboard Kit Group B – Mech...](https://mechanicalkeyboards.com/products/gdk-lab-dk1-60-barebones-60-hotswap-wireless-diy-keyboard-kit-group-buy)
- 2026-12-03：[Las mejores opciones para 2026 teclados mecánicos de alto rendimiento: Veloci...](https://spanish.alibaba.com/g/2026-mechanical-keyboards.html)
- 2026-12-02：[Grossiste kit clavier hotswap-Acheter les meilleurs kit clavier hotswap lots ...](https://french.alibaba.com/wholesale/hotswap-keyboard-kit_99.html)
- 2026-12-02：[Venta al por mayor teclado mecánico 87 teclas caliente-Compra los mejores tec...](https://spanish.alibaba.com/wholesale/mechanical-keyboard-87-keys-hot_6.html)
- 2026-12-03：[【GB】疾速落地!MOK AIR|75%紧凑配列矮轴套件](https://www.zfrontier.com/app/flow/N36XNLZQqYag)
- 2026-12-03：[[IC]Bella-你的第一把高端直列分体键盘](https://www.zfrontier.com/app/flow/YVOOxAZz3dGp)
- 2026-11-28：[设计背后 | D.CR-8 从跑车结构语言到客制化键盘的完整回顾](https://www.zfrontier.com/app/flow/3E3rd9GVL99A)
- 2026-12-03：[Gamakay × Naugh Shrak NS68 – Hall Effectゲーミングキーボード – GamaKay](https://gamakay.com/ja-mx/blogs/news/gamakay-x-naugh-shark-65-hall-effect-magnetic-keyboard-unbeatable-budget-gaming-keyboard-with-8k-polling)
- 2026-12-03：[Gamakay × Naugh Shrak NS68 – Hall-Effect Gaming-Tastatur – GamaKay](https://gamakay.com/de/blogs/news/gamakay-x-naugh-shark-65-hall-effect-magnetic-keyboard-unbeatable-budget-gaming-keyboard-with-8k-polling)
- 2026-12-03：[YUNZIl IF99 Wireless Mechanical Keyboard Manual](https://manuals.plus/m/3be60f3fadf7f0d2910f9a6b5da50d3bc4457acd4ae93b440ede3eaf42322eff_optim.pdf)
- 2026-12-02：[Twin双生键盘](https://www.zfrontier.com/app/eqp/0E8Wa4Ne349g)
- 2026-12-03：[ハイキュー!! キーボードクリッカー (B 青叶城西高校) グッズ - Neowing](https://www.neowing.co.jp/product/NEOGDS-1101081)
- 2026-12-03：[Keyreative - KeyAtlas](https://keyatlas.io/vendors/keyreative)
- 2026-11-29：[【IC】Ripple/涟漪 & 60% 机械套件/可替换门牙](https://www.zfrontier.com/app/flow/qEr7ldZKpx3x)
- 2026-12-03：[哔哩哔哩键盘 - Top 10件哔哩哔哩键盘 - 2026年12月更新 - 淘宝Taobao|天猫Tmall](https://www.taobao.com/list/product/%E5%93%94%E5%93%A9%E5%93%94%E5%93%A9%E9%94%AE%E7%9B%98.htm)
- 2026-12-03：[About KeebTracker — Mechanical Keyboard Stock Tracker](https://keebtracker.org/about)
- 2026-12-03：[Keyboard Price History Tracker — KeebTracker](https://keebtracker.org/price-history)
- 2026-12-03：[Buy GMK keycaps | Exclusive Keycap Group Buys](https://www.gmk.net/shop/en/group-buys/?p=5)
- 2026-12-03：[GMK CYL Selene Keycap Set (Group-Buy) – Delta Key Co.](https://deltakeyco.com/en-sg/products/gmk-selene-keycap-set-group-buy)
- 2026-12-03：[GMK HangulBeit | 5 Dec - 11 Jan 2026 - Completed Keycaps | KeyAtlas - KeyAtlas](https://keyatlas.io/projects/gmk-hardarbeit-tkl-5-dec-11-jan-2026)
- 2026-12-03：[Deadline studio X Hammer works - HMC PBT keycaps - Group Buy Keycaps | KeyAtl...](https://keyatlas.io/projects/deadline-studio-x-hammer-works-hmc-pbt-keycaps)
- 2026-12-03：[View all](https://keycaplendar.com/image)
- 2026-12-02：[从0.01到MelGeek|磁轴之前，那些被时间掩埋的客制化往事](https://www.zfrontier.com/app/flow/L8kgY3YqMaGK)
- 2026-11-30：[zFrontier 装备前线](https://zfrontier.com)
- 2026-11-29：[学习笔记](https://m.zfrontier.com/app/tag/2004?guideWikiId=bLdR9RW2led0)
- 2026-12-03：[装备库](https://m.zfrontier.com/app/equip-lib)
- 2026-12-03：[最喜欢的一集 3.0](https://m.zfrontier.com/app/flow/8lPJMrzryyQR)
- 2026-12-02：[前线键盘工坊正式入驻|一站式组装·成品服务](https://m.zfrontier.com/app/flow/G6pvYo56MOaY)
- 2026-12-03：[客制化键盘观望](https://www.zfrontier.com/app/flow/aVx0Aq5EL6pE)
- 2026-12-02：[[GB]VisionDN87 套件|机械/磁轴](https://www.zfrontier.com/app/flow/v6g73a0oY5Bj)
- 2026-12-03：[[定金] Grand TKL 客制化机械键盘套件](https://www.zfrontier.com/app/mch/lVbV4kWA6wWa)
- 2026-11-28：[【团购】Dia by NoNumbers 60%套件](https://m.zfrontier.com/app/flow/LLY15OVKZQVw)
- 2026-11-30：[新的60键盘已经出现🔥🦾](https://m.zfrontier.com/app/flow/anvy5oKqpZl6)
- 2026-12-03：[[GB]Seal80 Dolch Edition](https://m.zfrontier.com/app/flow/0wgxAndm5Bz8)
- 2026-12-02：[Kraze By Nuxroskb](https://m.zfrontier.com/app/eqp/R1VLKgqkbBvN)
- 2026-12-03：[【GB】再一次的初见——1TAP R60](https://m.zfrontier.com/app/flow/ZNvbjBLa9E0y)
- 2026-12-02：[Akuma60的预购团](https://www.zfrontier.com/app/flow/BQq6Wl9JlwOV)
- 2026-12-01：[(有抽奖)汇报原创细黑线盲订团进度情报非复刻,还有关于某人所做之事的回应](https://m.zfrontier.com/app/flow/XMBdyA8Xb67A)
- 2026-12-03：[【GB 团购开启】Linedge 65% - 圆润时代的锐利异类](https://www.zfrontier.com/app/flow/Yy8VABwAoZ01)
- 2026-11-30：[[选色 & GB预告] Horizon TKL](https://www.zfrontier.com/app/flow/PlR9qmzxRPO1)
- 2026-11-28：[【GB现货团】折纸100 大配列套件](https://www.zfrontier.com/app/flow/ywBAonGbpdWd)
- 2026-12-03：[[GB] Horizon TKL](https://www.zfrontier.com/app/flow/BXN9nQLn36Yr)
- 2026-11-29：[Milkyway MASS 80](https://m.zfrontier.com/app/eqp/flows/0Bx1G5zYveeY)
- 2026-11-30：[【GB】Syrin TKL 准现货发售](https://m.zfrontier.com/app/flow/xW6BVXqmA9lp)
- 2026-11-29：[[GB重大更新]SENSY工作室开放日回顾& Seal 80%延长团购](https://m.zfrontier.com/app/flow/OwV8wyRwoYgw)
- 2026-11-26：[[GB] - Ore 60%](https://www.zfrontier.com/app/flow/LZYoA71gdNEw)
- 2026-12-02：[Bifrost BF80/880](https://m.zfrontier.com/app/eqp/07Ae6A9oOqKV)
- 2026-11-26：[【GB】Jahre 65%](https://www.zfrontier.com/app/flow/Ow1m7MavxRZw)
- 2026-11-29：[【GB】Buckling 80/终于来到的大配列](https://www.zfrontier.com/app/flow/JaYKjPrY5LK1)
- 2026-12-03：[【GB】 KBS OINN 65](https://www.zfrontier.com/app/flow/O5akVYxanVq3)
- 2026-11-29：[[GB] PAPER 65 开启团购](https://www.zfrontier.com/app/flow/lJ7EBYXMKMVo)
- 2026-12-02：[【截团提醒】D.CR-8 早鸟](https://www.zfrontier.com/app/flow/EXX5GdjrmVX0)
- 2026-11-27：[[IC] Sumo_WKL | 40% keyboard with USB Hub & SD Card Reader (Staggered Renders)](https://geekhack.org/index.php?topic=127336.msg3221077)
- 2026-12-01：[MelGeek launches MADE90 keyboard with 8000Hz polling, Codex integration & AI ...](https://www.gizmochina.com/2026/12/01/melgeek-made90-keyboard-launched-specs-price/)
- 2026-12-03：[DESIGNING A CUSTOM GMK-KEYCAP SET GUIDELINES](https://www.gmk.net/fileadmin/user_upload/faq/Guidelines_for_Custom_GMK_Keycap_Set_14.pdf)
- 2026-12-03：[OTD 360 Corsa Plate and PCB Recreation](https://digitalcommons.calpoly.edu/cgi/viewcontent.cgi?params=/context/cpesp/article/1301/&path_info=OTD_360_Corsa_Plate_and_PCB_Recreation.pdf)
- 2026-12-03：[K98PRO Mechanical keyboard](https://static.lingbaoes.com/static/pdf/2026-0415-174457-2980.pdf)
- 2026-11-26：[系列 - 21ic电子技术开发论坛](https://bbs.21ic.com/tags/replies-%E7%B3%BB%E5%88%97-36.html)
- 2026-12-03：[Diseño de un teclado mecánico de alta gama](https://riunet.upv.es/server/api/core/bitstreams/2c53653d-08b8-4641-96e0-cd74c2e48d2f/content)
- 2026-11-27：[[GB] Ursus - EC & MX 65% | GB on November 25. (Group Buy Live)](https://geekhack.org/index.php?topic=127337.msg3221010)
- 2026-12-03：[[IC] Ursus - EC & MX 65% | GB on November 25. (Group Buy Live)](https://geekhack.org/index.php?topic=125225.msg3221011)
- 2026-12-03：[“Enjoy your feeling”: A media archeology of material publics](https://www.sci-hub.ru/download/2024/6502/113fba28ab86cd050c7a3901a45c2cc0/bassett2017.pdf)
- 2026-12-03：[ThicThock Marshmallow Switch Review](https://static1.squarespace.com/static/5e5af256556661723b861bd1/t/5e6436610a1d4b4e74022694/1583625825845/ThicThock+Marshmallow+Switch+Review.pdf)
- 2026-12-02：[【GB】CYBERBOARD R6:东半球第二款支持 AI 的客制化键盘](https://www.zfrontier.com/app/flow/Xy8oYAyJJKwJ)
- 2026-12-02：[桌面部落 VINTEM75 三模机械键盘套件](https://www.zfrontier.com/app/eqp/RwxeGLoy5DO1)
- 2026-12-03：[ROG影魔磁轴键盘-淘宝逛一逛](https://guangtao.taobao.com/topic-187900269)
- 2026-12-03：[Group Buy Tracker — KeebTracker](https://keebtracker.org/group-buys)
- 2026-12-03：[ROG夜魔98 HE无线磁轴实测-淘宝逛一逛](https://guangtao.taobao.com/topic-160405079)
- 2026-12-01：[Wooting磁轴客制化键盘实测-淘宝逛一逛](https://guangtao.taobao.com/topic-153212925)
- 2026-12-02：[ROG夜魔磁轴键盘-淘宝逛一逛](https://guangtao.taobao.com/topic-185868922)
- 2026-12-03：[《无畏契约》磁轴键盘，快人一步锁头-淘宝逛一逛](https://guangtao.taobao.com/topic-166904067)
- 2026-12-02：[电竞C位磁轴键盘-淘宝逛一逛](https://guangtao.taobao.com/topic-196597799)
- 2026-12-01：[矮磁轴秒响应-淘宝逛一逛](https://guangtao.taobao.com/topic-195000804.html)
- 2026-12-03：[アップデート状况](https://shop.yushakobo.jp/pages/updates)
- 2026-12-03：[Rainy75客制化键盘三件套-淘宝逛一逛](https://guangtao.taobao.com/topic-165406042)
- 2026-12-03：[[Group Buy] Do.25 Keyboard Kit](https://en.zfrontier.com/products/do25-keyboard-kit)
- 2026-12-03：[GDK Lab DK1-60 Barebones 60% Hotswap Wireless DIY Keyboard Kit Group B – Mech...](https://mechanicalkeyboards.com/products/gdk-lab-dk1-60-barebones-60-hotswap-wireless-diy-keyboard-kit-group-buy)
- 2026-12-03：[Las mejores opciones para 2026 teclados mecánicos de alto rendimiento: Veloci...](https://spanish.alibaba.com/g/2026-mechanical-keyboards.html)
- 2026-12-02：[Grossiste kit clavier hotswap-Acheter les meilleurs kit clavier hotswap lots ...](https://french.alibaba.com/wholesale/hotswap-keyboard-kit_99.html)
- 2026-12-02：[Venta al por mayor teclado mecánico 87 teclas caliente-Compra los mejores tec...](https://spanish.alibaba.com/wholesale/mechanical-keyboard-87-keys-hot_6.html)
- 2026-11-27：[ATK and Qwertykeys Announce Hex 80 V2 Hall Effect Gaming Keyboard](https://pcmasterinsider.com/atk-qwertykeys-hex-80-v2-keyboard/)
- 2026-12-03：[Katina TKL Landing](https://innstudio.net/pages/katina-tkl-landing)
- 2026-12-03：[Katina TKL 落地页](https://innstudio.net/zh/pages/katina-tkl-landing)
- 2026-12-03：[【GB】疾速落地!MOK AIR|75%紧凑配列矮轴套件](https://www.zfrontier.com/app/flow/N36XNLZQqYag)
- 2026-11-27：[TOPPING拓品的微博_新浪新闻](https://www.sina.cn/media/6011361514)
- 2026-12-02：[[IC]Bella-你的第一把高端直列分体键盘](https://www.zfrontier.com/app/flow/YVOOxAZz3dGp)
- 2026-12-03：[ATK RS7 V2磁轴键盘真香现场-淘宝逛一逛](https://guangtao.taobao.com/topic-160119884)
- 2026-12-03：[Gamakay × Naugh Shrak NS68 – Hall Effectゲーミングキーボード – GamaKay](https://gamakay.com/ja-mx/blogs/news/gamakay-x-naugh-shark-65-hall-effect-magnetic-keyboard-unbeatable-budget-gaming-keyboard-with-8k-polling)
- 2026-12-03：[无畏契约磁轴键盘推荐-淘宝逛一逛](https://guangtao.taobao.com/topic-142133950)
- 2026-12-03：[Gamakay × Naugh Shrak NS68 – Hall-Effect Gaming-Tastatur – GamaKay](https://gamakay.com/de/blogs/news/gamakay-x-naugh-shark-65-hall-effect-magnetic-keyboard-unbeatable-budget-gaming-keyboard-with-8k-polling)
- 2026-12-03：[YUNZIl IF99 Wireless Mechanical Keyboard Manual](https://manuals.plus/m/3be60f3fadf7f0d2910f9a6b5da50d3bc4457acd4ae93b440ede3eaf42322eff_optim.pdf)
- 2026-12-03：[用户手册](https://cdn.shopify.com/s/files/1/0609/5428/0135/files/3108_3087usermanualV1.0.pdf?sub_id=undefined)
- 2026-12-03：[洛天依 X CHERRY 联名款 MX3.0S TKL87键机械电竞游戏办公键盘](https://mall.bilibili.com/detail.html?loadingShow=1&noTitleBar=1&itemsId=10333412&msource=Mdynamic_174501086&track_id=__BGMT__)
- 2026-12-03：[拜年纪 | 周边游园会](https://mall.bilibili.com/act/aicms/shyi4SU2c.html)
- 2026-12-02：[【IC】Kurisu TKL](https://www.zfrontier.com/app/flow/q5NKqbYxog3x)
- 2026-11-28：[Twin双生键盘](https://www.zfrontier.com/app/eqp/0E8Wa4Ne349g)
- 2026-12-02：[【IC】OINN 65键盘 & 二色模具预告](https://www.zfrontier.com/app/flow/aaXn9x79a9oo)
- 2026-12-03：[超多好礼尽在电玩价日!](https://mall.bilibili.com/act/aicms/S4aVRSEU3.html?msource=cm_dongtai_0)
- 2026-12-03：[哔哩哔哩键盘 - Top 10件哔哩哔哩键盘 - 2026年12月更新 - 淘宝Taobao|天猫Tmall](https://www.taobao.com/list/product/%E5%93%94%E5%93%A9%E5%93%94%E5%93%A9%E9%94%AE%E7%9B%98.htm)
- 2026-11-29：[《社畜喵-第二弹》个性键帽](https://www.zfrontier.com/app/flow/n5NLZR8jnLAv)
- 2026-12-03：[Keyboard Builders' Digest](https://mail.kbd.news/)
- 2026-12-03：[ほぼ週刊キーボードニュース](https://www.kbdnews.jp/)
- 2026-12-03：[About KeebTracker — Mechanical Keyboard Stock Tracker](https://keebtracker.org/about)
- 2026-12-03：[Keyboard Price History Tracker — KeebTracker](https://keebtracker.org/price-history)
- 2026-12-03：[Why Choose Keebdex? - Keebdex](https://keebdex.org/why-choose-keebdex)
- 2026-12-03：[⌨️ Key Smash Tracker](https://keysmash.berrry.app/)
- 2026-12-03：[KeycapLendar](https://keycaplendar.firebaseapp.com/)
- 2026-12-03：[Group Buy & Pre Order](https://klc-playground.com/collections/new-arrivals)
- 2026-12-03：[Buy GMK keycaps | Exclusive Keycap Group Buys](https://www.gmk.net/shop/en/group-buys/?p=5)
- 2026-12-03：[GMK CYL Selene Keycap Set (Group-Buy) – Delta Key Co.](https://deltakeyco.com/en-sg/products/gmk-selene-keycap-set-group-buy)
- 2026-12-03：[GMK HangulBeit | 5 Dec - 11 Jan 2026 - Completed Keycaps | KeyAtlas - KeyAtlas](https://keyatlas.io/projects/gmk-hardarbeit-tkl-5-dec-11-jan-2026)
- 2026-12-03：[Keypora Group Buy 2022 — Alpha Keycaps](https://alphakeycaps.com/groupbuy2022)
- 2026-12-03：[Deadline studio X Hammer works - HMC PBT keycaps - Group Buy Keycaps | KeyAtl...](https://keyatlas.io/projects/deadline-studio-x-hammer-works-hmc-pbt-keycaps)
- 2026-12-03：[GMK Selene Group Buy](https://mechanicalkeyboards.com/collections/gmk-selene-group-buy)
- 2026-12-03：[Behind the scenes 219](https://kbd.news/Behind-the-scenes-219-2942.html)
- 2026-12-03：[Smallcat Uni 2](https://kbd.news/Smallcat-Uni-2-2941.html)
- 2026-12-03：[Modula](https://kbd.news/Modula-2940.html)
- 2026-12-03：[keycaplendar](https://keycaplendar.com/)
- 2026-12-03：[Contact us](https://keycaplendar.com/contact)
- 2026-12-03：[Discover features](https://keycaplendar.com/image)
- 2026-12-03：资源库初版上线。本周圈层动态详见周报存档。

<details class="keb-archive"><summary>已归档（1）</summary>

- 2026-12-12：[[GB]VisionDN87 套件|机械/磁轴](https://www.zfrontier.com/app/flow/v6g73a0oY5Bj)
</details>
<!-- dynamics:circle:end -->
<!-- circle-feed:end -->

<!-- xhs-hot:start -->
## 小红书键圈爆款榜（2026-12-04）

> 数据源：小红书爆款笔记洞察（互动 1000+ 笔记，近 30 天；互动数截至入库时间，非实时）。
> 检索词：键盘 / 机械键盘 / 客制化键盘 / 数字键盘 / 单手键盘 / GH60 / 桌搭 / 外设，去重后共 44 条。
> 核心观察：互动 1000+ 门槛下键圈垂类爆款稀缺——榜单头部是电竞热点抽奖、知识科普、办公场景等跨界内容；纯客制化组盘笔记集中在 1100-3300 互动区间，但产出稳定（白车姬 3 条入榜），系列化模板有效。

### 互动 Top 15（发布于 2026-11-05 至 2026-12-03）

| # | 笔记 | 作者 | 互动 | 赞/藏/评 | 发布 | 类型 |
|---|------|------|------|----------|------|------|
| 1 | [恭喜BLG夺冠！！！🏆免费送键盘！](https://www.xiaohongshu.com/explore/6af91e5b000000002b01b388) | [ATK](https://www.xiaohongshu.com/user/profile/657eb72f000000001902cb00) | 7w+ | 2w+/1w+/3w+ | 11-15 | 电竞热点+品牌抽奖 |
| 2 | [iPhone的键盘那么小，为什么你总能按对?](https://www.xiaohongshu.com/explore/6afed007000000002b033e08) | [亿点知识君](https://www.xiaohongshu.com/user/profile/6655a57900000000070042ac) | 6w+ | 4w+/4404/1w+ | 11-19 | 知识科普 |
| 3 | [打完你键盘所有字母是什么？这都什么鬼啊！](https://www.xiaohongshu.com/explore/6b03fd0d0000000024032206) | [醒醒点灯呐](https://www.xiaohongshu.com/user/profile/604f4a4d0000000001007dca) | 6w+ | 5000+/2308/5w+ | 11-23 | 互动玩法 |
| 4 | [超自然端游键位](https://www.xiaohongshu.com/explore/6afa64ff000000002b007d91) | [布丁兔](https://www.xiaohongshu.com/user/profile/68bec7f30000000019023138) | 5w+ | 3w+/1w+/242 | 11-16 | 游戏键位 |
| 5 | [从0开始学电脑，从认识键盘开始！](https://www.xiaohongshu.com/explore/6af729de000000001802710e) | [Excel办公技巧](https://www.xiaohongshu.com/user/profile/6a8bfa930000000013031401) | 4w+ | 2w+/2w+/51 | 11-13 | 办公科普 |
| 6 | [解压小键盘折纸](https://www.xiaohongshu.com/explore/6b001484000000002c00dd82) | [是云云吖](https://www.xiaohongshu.com/user/profile/6ab8bd4f0000000013031801) | 3w+ | 1w+/2w+/66 | 11-20 | 解压手工 |
| 7 | [以防你没有见过小猫咬你的笔记本键盘](https://www.xiaohongshu.com/explore/6b0539b6000000002b03376a) | [漂亮铜锣烧](https://www.xiaohongshu.com/user/profile/690de13d000000003702a838) | 3w+ | 2w+/1362/927 | 11-24 | 萌宠 |
| 8 | [小新键帽盲盒？！！打工人的键盘被可爱暴击⌨️](https://www.xiaohongshu.com/explore/6af911e2000000002b0059ce) | [办公室桃子吖](https://www.xiaohongshu.com/user/profile/59b100135e87e77e05cdb5f8) | 3w+ | 3w+/1470/55 | 11-15 | 键帽周边 |
| 9 | [🎁BLG夺冠！磁轴键盘+电竞椅直接掉落](https://www.xiaohongshu.com/explore/6af80a75000000001802b95d) | [Morphling变体精灵](https://www.xiaohongshu.com/user/profile/639056ad000000001f016350) | 2w+ | 5000+/5000+/1w+ | 11-14 | 电竞热点+品牌抽奖 |
| 10 | [我大受震憾](https://www.xiaohongshu.com/explore/6b03e477000000002b029064) | [心碎炒年糕](https://www.xiaohongshu.com/user/profile/66c7301a000000001d022478) | 2w+ | 2w+/1486/113 | 11-23 | 搞笑晒物 |
| 11 | [你们把键盘涂满是什么字？](https://www.xiaohongshu.com/explore/6b002721000000002c00e477) | [蛋仔迪迪](https://www.xiaohongshu.com/user/profile/63ecf14400000000260106d5) | 1w+ | 770/496/1w+ | 11-21 | 互动玩法 |
| 12 | [苹果真能藏！iPhone键盘藏了这么多隐藏功能](https://www.xiaohongshu.com/explore/6b0ac971000000002500bada) | [一网一匠](https://www.xiaohongshu.com/user/profile/5ccd8db50000000010012666) | 5000+ | 3731/3602/394 | 11-28 | 知识科普 |
| 13 | [Steam｜定制机械键盘的休闲模拟游戏](https://www.xiaohongshu.com/explore/6afd106d000000002b0180ab) | [游研社](https://www.xiaohongshu.com/user/profile/5baa45599b4571000154cc9d) | 5000+ | 4462/2060/434 | 11-18 | 游戏内容 |
| 14 | [桌面搭子怎么配！老公手把手教你～](https://www.xiaohongshu.com/explore/6b092a59000000002b039657) | [麻姐姐闲得晃](https://www.xiaohongshu.com/user/profile/6004ebd000000000010000e2) | 5000+ | 3591/4542/68 | 11-27 | 桌搭场景 |
| 15 | [¥23的手机壳，¥11的板子，拼出墨水屏](https://www.xiaohongshu.com/explore/6b0918db000000002b018634) | [宅趣酷玩](https://www.xiaohongshu.com/user/profile/5cdcf954000000001701076b) | 5000+ | 2794/3785/64 | 11-27 | 低成本DIY |

### 品牌官号动作观察（近 30 天）

| 品牌 | 笔记 | 互动 | 模板 |
|------|------|------|------|
| ATK | [恭喜BLG夺冠！！！🏆免费送键盘！](https://www.xiaohongshu.com/explore/6af91e5b000000002b01b388) | 7w+ | 电竞赛事热点蹭节点 + 抽奖 |
| MCHOSE 迈从 | [新色预告｜K99 V3 客制化键盘](https://www.xiaohongshu.com/explore/6b0c4d0d000000002501ddba) / [迈从丨XLG 正式连接！](https://www.xiaohongshu.com/explore/6b0f9d18000000003201eee1) / [今日开售 / 迈从 G87 V3 机械键盘](https://www.xiaohongshu.com/explore/6b057ecf000000002b03adfa) | 3039 / 1809 / 1546 | 新色预告 → 联名官宣 → 开售的全周期官号节奏（近 30 天 3 条入榜，量产键圈最活跃官号） |
| EWEADN 前行者 | [🎁2w粉达成！0 元抽前行者外设全家桶](https://www.xiaohongshu.com/explore/6af4422c00000000180398a7) | 2931 | 粉丝里程碑抽奖 |
| ROG 玩家国度 | [标准版CDK派送中🎁联名外设高燃登场！](https://www.xiaohongshu.com/explore/6afc0039000000002c00ce79) | 2052 | 游戏联名 CDK 派送 |
| 漫步者花再 | [12.17开🎁/ 感恩节千元桌搭大礼包0元送](https://www.xiaohongshu.com/explore/6b0795d4000000001b01ed1e) | 1987 | 节日节点 + 多品联合抽奖 |
| MelGeek | [MADE90机械键盘丨能玩会造 创想更高效🎁](https://www.xiaohongshu.com/explore/6b080c74000000002b03342d) / [MADE90三模机械键盘｜现已正式开售（🎁⌨️）](https://www.xiaohongshu.com/explore/6b0e3e1c000000002f02c6c1) | 1692 / 1631 | 预热 → 开售两段式 |

### 键圈垂类作者样本（纯客制化内容集中在 1100-3300 互动）

- [大古贼靠谱](https://www.xiaohongshu.com/user/profile/57ef56f7bd0da50a2b282c1b)：[什么叫做你的键盘下面有个屏幕？？？](https://www.xiaohongshu.com/explore/6afeb6ac0000000016018b2a) 3277 互动（11-19）——带屏键盘猎奇点
- [白车姬](https://www.xiaohongshu.com/user/profile/5edb75bd0000000001004ee1)：3 条组盘入榜——[今天组一把wooting 60v2➕冰川透键帽](https://www.xiaohongshu.com/explore/6b01545f000000002903c7bc) 2188、[今天组一把Matrix十周年闪黑➕JTK红白机](https://www.xiaohongshu.com/explore/6af1745e0000000034014731) 1309、[今天组一把wooting 80he➕朝天酱核动力键帽](https://www.xiaohongshu.com/explore/6afaa95e000000002b02ba4b) 1133；"今天组一把"系列化模板
- [郑百万](https://www.xiaohongshu.com/user/profile/66f61223000000001d030d56)：[🎀雾桃渐变 / 迈从G87V3⌨️桌搭本命键盘+1](https://www.xiaohongshu.com/explore/6affebcf000000002b0248d2) 1755 互动——第三方内容号为品牌新品造势样本
- [iFeng](https://www.xiaohongshu.com/user/profile/5fae478d0000000001007ee6)：[今年第二喜欢的全铝磁轴键盘‼️](https://www.xiaohongshu.com/explore/6b0912e8000000002a00c141) 1432 互动（11-27）

> 数据明细与完整 44 条见运营空间 `淘宝运营/shop_promotion/xhs_data/`（原始 JSON + 去重数据集）。
<!-- xhs-hot:end -->