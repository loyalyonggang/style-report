# 个人形象分析图鉴 · style-report

在 Codex 对话中附上一张清晰的正面人像，输入 `$style-report` 发送。默认生成四张独立的中文 PNG，每张 1600 × 2400 像素。

## 直接调用

| 想要的结果 | 随照片一起发送 |
|---|---|
| 四张完整图鉴 | `$style-report` |
| 面部线稿、造型评分与建议 | `$style-report 只做面部分析` |
| 15 款发型试换和 5 处细节 | `$style-report 只做发型，保留自然卷，不染发` |
| 试妆前后对比和 4 款妆容 | `$style-report 只做妆容，适合戴眼镜的日常淡妆` |
| 11 套穿搭对比 | `$style-report 只做穿搭，适合通勤，偏好裤装` |

同一对话已经约定要做个人形象分析时，可以直接发送下一张照片。新对话中若未自动识别，附上技能名即可。建议在自然光下平视镜头，露出眉眼和发际线。若想更准确地展示穿搭比例，可再附一张同一人的全身照。

试妆、换发和试穿均为 AI 模拟。仅上传头像时，生成的身形也属于模拟。评分只表达当前照片的主观造型效果。

## 在另一台 Mac 安装

需要有仓库读取权限，并已在终端登录 GitHub CLI。在终端运行以下命令。若目标目录已经存在，请先核对已有版本，避免覆盖本地改动。

```sh
skills_dir="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$skills_dir"
gh repo clone loyalyonggang/style-report "$skills_dir/style-report"
```

重新打开 Codex，在新对话输入 `$style-report`，选择「个人形象分析图鉴」并附上照片。生成试换素材需要 Codex 内置生图功能。固定排版需要 Node.js、playwright-core、Chrome 和中文字体。脚本会查找 Codex 自带的 playwright-core 和 macOS 默认 Chrome，也支持用环境变量 `CHROME_PATH` 指定浏览器路径。

## 本地检查

在仓库根目录运行以下命令，可检查脚本语法和样例数据格式。

```sh
node --check scripts/render.cjs
node --check scripts/layout.js
node -e "JSON.parse(require('node:fs').readFileSync('assets/example.json', 'utf8'))"
```

日常在 Codex 中直接调用即可。手动验证排版时，按[素材制作说明](references/production.md)准备对应图片，再参照[数据样例](assets/example.json)填写本次任务的 JSON。将照片、个人分析数据和导出的结果放在仓库目录之外。下方命令仅渲染发型页，省略最后的 `hair` 可导出四页。

```sh
node scripts/render.cjs /path/to/job/report.json /path/to/new-output hair
```

仓库只包含技能、排版代码、说明和示例数据。请勿把用户照片、个人报告或访问凭据提交到仓库。
