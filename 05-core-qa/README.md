# 05 · 总控架构与测试发布组（2 人）

**职责范围**：跨组集成、构建 `runtime/`、自动化回归检查、性能优化与定期 Release 发布。

- `campus-scope.json`：一期范围锁配置（仅 `yuelu / lunan / xiaoxiang`，二期为 `tianxin / kaifu / xinglin`）。
- `scripts/dev_server.py`：本地无缓存预览服务器（`http://127.0.0.1:18923/`）。
- `scripts/verify_partitions.py`：分区完整性与三校区纯净度自检脚本。
- `roam-tools/`：队友 `04-Roam/tools/` 自动化构建与验收脚本。
- `roam-meta/`：队友 `04-Roam/package.json`（含 `three@0.179.1` 依赖基线）与说明。
- `gta-checks/`：我方原工程实机检查脚本（`gamecheck.py`, `crashcheck.py`, `ridecheck.py`, `mobilecheck.py`, `verify.py`, `shots.json`）。
