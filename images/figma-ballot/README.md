# Figma 选票与主张说明素材

来源：用户从 Figma 导出，位于 `C:/Users/17457/Desktop/蛇口/选票点击逻辑/`。

- `sheet-4.svg` 对应 `Group 4.svg`：默认选票。
- `sheet-5.svg`、`sheet-6.svg`、`sheet-7.svg`：其他导出的选票参考状态。
- `sheet-8.svg` 对应 `Group 8.svg`：含红色对号的参考选票。
- `policy-reformer.svg`：张国栋的主张。
- `policy-moderate.svg`：陈慧芳的主张。
- `policy-conservative.svg`：刘德明的主张。
- `policy-panel-5.svg`、`policy-panel-6.svg`、`policy-panel-8.svg`：原手绘提示框。

SVG 均按原文件复制，保留原始宽高、文字轮廓和嵌入的图片。组件以默认选票为底图，候选人对应真实可点击按钮。选中标记通过一个小窗口显示原 `Group 8` 的对号区域，在三个选项间移动；源文件及路径没有修改。悬停提示使用原提示框和对应主张 SVG。

关闭及确认按钮沿用游戏内已采用的手绘纸质按钮。确认操作连接原投票函数，保留投票动画、结果及本地记录。

源码：`assets/figma-ballot.js`、`assets/figma-ballot.css`。重新接入脚本：`engine-source/install-figma-ballot.mjs`。
