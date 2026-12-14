[English](README.md) | 中文 | [Esperanto](README.eo.md)

# dsh-review-spinner

当某个 DSH 会话正在运行**复核**子代理时，它在左侧列表中的那一行会变成**深紫红**，并在行首多出一条同色竖条。你可以继续在另一个对话里干活，抬眼就能看到那边的会话已经走到复核这一步；复核结束时，这一行会自动恢复成默认的灰色转圈。

![左侧列表里正在复核的会话行](docs/preview.png)

## 识别规则

满足下面两个条件时，会话行才会高亮：该会话有**直接子代理**仍在运行，**并且**那个子代理是一次复核委派：

- 子代理的持久名字里含 `review` —— `reviewer`、`docs-review`、`a11y-review`、`pr-42-review`……；或
- 子代理的创建描述里含 `复核` —— 中文用法里复核通常这样描述（`独立复核 登录流程`……）。

普通的工作型子代理、会话自己这一轮的执行，以及应用里其它所有加载转圈，都保持原来的主题色。

## 安装

需要带 Web 应用的 DSH profile，DSH 版本 `>= 0.2.2-rc.4`。

**Discover（推荐）** —— 打开实验性的 **Custom plugin indexes** 插件，进入 **Plugins → Discover → Add index source**，填入：

```
https://raw.githubusercontent.com/popexizhi/dsh-review-spinner/main/market/index.json
```

**从 Git 安装** —— **Plugins → Add plugin** 里填：

```
git+https://github.com/popexizhi/dsh-review-spinner.git
```

需要可复现安装时，把 `<commit>` 换成仓库历史里的 40 位提交号（Discover 列表里每个版本已经钉好对应提交）：

```
git+https://github.com/popexizhi/dsh-review-spinner.git#<commit>
```

**从本地目录安装** —— 把这个目录复制到固定位置，然后 **Plugins → Add plugin** 选择该目录。

插件本身就是 bundle：它会注册自己并在每次启动时自动加载。装完刷新一次 Web 页面即可。想停用或卸载，到 **Plugins → Installed plugins** 里关闭或移除。

## 颜色

默认深紫红 `#86198f`：在浅绿色侧栏底色上对比度约 5.8:1（DSH 默认转圈约 2.6:1）。不改插件也能换色：

```css
:root { --dsh-review-spinner-color: #6d28d9; }
```

## 实现方式

- 前端（React）侧：一个 Client 入口往侧栏的 `sidebar.session.row.trailing` 插槽注册一个不可见标记，只对「当前有复核子代理在跑」的行生效。子代理信息来自会话列表的 `subagentCatalog` 投影和共享的会话状态 hook。
- 样式侧：该标记带两条作用域 CSS。一条把该行里宿主自己的 `svg[data-state="ongoing"]` 改色（颜色、16px 尺寸、3.2 线宽、更清晰的底环）；另一条用 `box-shadow` 在行首画一条 3px 竖条。两者都用 `:has([data-dsh-review-active])` 限定，所以其它行、其它转圈都不受影响。

没有改动 DSH 本体 —— 插件只用了公开的 Client 插槽 API 和文档里的主题变量。

## 限制

- 靠子代理的名字/描述匹配，所以既不带 `review` 也不带 `复核` 的复核委派不会被高亮。
- 只统计直接子代理，孙级（子代理再派子代理）的复核看不到。
- 染色依赖宿主的行结构（`data-row-key`、`svg[data-state="ongoing"]`）。将来 DSH 若改了这些，最坏结果是高亮不再出现，侧栏本身不受影响。

## 许可证

MIT
