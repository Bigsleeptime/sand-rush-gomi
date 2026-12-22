# 参与滑沙大冒险

遇到游戏问题或有玩法建议，请先搜索[已有议题](https://github.com/chenshiyi947-dotcom/sand-rush/issues)。安全漏洞请走[私下报告渠道](SECURITY.md)。

## 提交改动

1. Fork 仓库，从最新 main 创建描述改动的分支，例如 `fix/touch-pause`。
2. 根据[开发文档](docs/development.md)修改源码。游戏应继续支持键盘、触屏和离线启动。
3. 在根目录执行以下命令。文档改动可以跳过第一条。

   ```sh
   node scripts/build.mjs
   node scripts/build.mjs --check
   node tests/physics.cjs
   node tests/session.cjs
   ```

4. 用浏览器打开根目录的 index.html，验证改动。修复故障时尽量加入能复现原问题的测试。
5. 提交源码和对应的构建结果。发起拉取请求时说明变更动机、验证结果和对存档的影响。视觉变化请附截图。

只提交有权分享的代码和素材，并注明第三方来源及授权。请遵守[社区行为准则](CODE_OF_CONDUCT.md)。
