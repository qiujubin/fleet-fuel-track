# 项目长期记忆 — 车队油耗轨迹回填

## 每日跑批（唯一入口）

```bash
cd /e/WorkSpace/workbuddy/2026-09-27-17-41-57
"/c/Users/Jubin/.workbuddy/binaries/python/envs/default/Scripts/python" tools/daily_run.py
```

一条命令完成：占用检查 → 备份 `backup_track_YYYYMMDD/` → 生成任务 → 易流云截图取速度
→ `fill_wps2.py` 写 R/S/T 列 → JSA 宏逐字节校验 → 写当日日志 → git 提交推送。

## 环境坑（2026-12-09 实测，已修）

- **Python**：PATH 上的 `python` 是 `~/.workbuddy/binaries/python/versions/3.13.12`，
  **没有 openpyxl / pywin32**。必须用 `envs/default/Scripts/python`（3.1.5 版 openpyxl，带 win32com）。
- **Node**：版本目录会随升级变化（22.22.2 → 22.23.4-6），`daily_run.py` 已改成
  `shutil.which("node")` + glob 兜底，不要再写死版本号。
- 目标表：`C:\Users\Jubin\Desktop\车辆维修，油耗\油耗考核10月_宏.xlsm`，
  **绝不能用 Excel 打开保存**（会丢 JSA 部件），只能用 WPS/win32com。
