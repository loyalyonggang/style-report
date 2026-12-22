# 个人形象分析图鉴 · style-report

给 Codex 一张正面人像，生成面部、发型、妆容和穿搭四张中文图鉴。每张图可单独生成，尺寸为 1600 × 2400 像素。

[快速安装](#快速安装) · [调用示例](#直接调用) · [下载 ZIP](https://github.com/loyalyonggang/style-report/archive/refs/heads/main.zip)

## 效果预览

以下四张图使用同一位 AI 生成的虚构人物。点击图片可查看高清原图。

| 面部美学分析报告 | 发型分析 · 15 款试换 |
| :---: | :---: |
| [![面部线稿、造型评分和五官分析](docs/examples/face.png)](https://raw.githubusercontent.com/loyalyonggang/style-report/main/docs/examples/face.png) | [![三档发型对比和五个造型细节](docs/examples/hair.png)](https://raw.githubusercontent.com/loyalyonggang/style-report/main/docs/examples/hair.png) |
| **妆容分析指南 · 局部与前后对比** | **个人穿搭风格分析 · 11 套试穿** |
| [![眉眼鼻唇特写和四种妆容](docs/examples/makeup.png)](https://raw.githubusercontent.com/loyalyonggang/style-report/main/docs/examples/makeup.png) | [![十一套全身穿搭与搭配建议](docs/examples/outfit.png)](https://raw.githubusercontent.com/loyalyonggang/style-report/main/docs/examples/outfit.png) |

## 快速安装

**让 Codex 安装**　复制下面这句话发给 Codex 即可。

```text
请从 https://github.com/loyalyonggang/style-report 安装仓库根目录的 style-report 技能，并检查本机的生图和排版环境。
```

**手动安装**　[下载 ZIP](https://github.com/loyalyonggang/style-report/archive/refs/heads/main.zip)，解压后将 `style-report-main` 改名为 `style-report`，把整个文件夹放入 `~/.codex/skills/`。如果设置了 `CODEX_HOME`，请放入其下的 `skills/`。确认路径为 `skills/style-report/SKILL.md`，避免多嵌套一层。

**用 Git 安装**　macOS 终端也可以直接运行以下命令，无需登录 GitHub。若目标目录已存在，请先核对本地版本。

```sh
skills_dir="${CODEX_HOME:-$HOME/.codex}/skills"
mkdir -p "$skills_dir"
git clone --depth 1 https://github.com/loyalyonggang/style-report.git "$skills_dir/style-report"
```

任选一种方式安装后，重新打开 Codex，在新对话中附上正面照并发送 `$style-report`。

生成试换素材需要 Codex 内置生图功能。固定排版需要 Node.js、playwright-core、Chrome 和中文字体。脚本会查找 Codex 自带的 playwright-core 和 macOS 默认 Chrome，也支持用环境变量 `CHROME_PATH` 指定浏览器路径。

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

仓库中的四张预览图使用虚构人物。请勿把用户照片、个人报告或访问凭据提交到仓库。
