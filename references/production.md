# 出图与校准

## 素材制作

每页以用户当次照片为编辑目标。下列提示适合内置图像工具。按当前人物替换所有方括号，补充实际发型、妆容、衣着和背景。整套都用同一张原始人像，若有额外的本人全身照，说明只用于穿搭身形。不要把示例图中的人物混进来。

**共用约束**

> Identity-preserve. Use the provided person as the sole identity reference. Preserve their exact face shape, individual features, age appearance, skin tone, hairline, skin texture, asymmetries and [visible distinguishing details]. Keep the same camera position and expression for comparable portraits. Natural photographic finish, no face slimming, no enlarged eyes, no retouching away distinctive features. One single asset, no text, symbols, labels, branding, dividers or watermark. For a contact sheet make perfectly even rectangular cells, edge to edge, zero gaps or margins, no merged cells.

### face · 原照和线稿

> Single 4:5 vertical technical illustration on pure white. Precise thin black ink line portrait of this exact person, front view from whole crown through neck to shoulders. Match the visible brow shape, eye spacing, nose, mouth and jawline. Keep hair off the face, describe it with sparse fine strokes. Pale grey dashed construction lines at brows, eyes, nose base, chin and midline. No shading or solid fills. No additional figures or panels.

用线稿直接生成六个局部。原图有明显侧转就保留角度，不声称线稿是实测。info 顺序为视角、表情、轮廓、头发、衣着、光线。notes 为额部、眉形、眼部、鼻部、下颌、唇部。scores 是六个 0–10 的主观造型分，依次为轮廓呈现、眉眼层次、发型修饰、衣色衬托、光线表现、整体协调。依据画面可见度、造型目标和搭配一致性评估，综合分、星星、进度条由程序计算。highlights 每条不超过 14 字。parts 依次为额头、眉眼、鼻部、颧骨、下颌线、唇部，每处三行短语。pros 写四条优势，tweaks 写三条观察与做法。tips 为发型、妆容、穿搭、拍照、妆面细节、仪态，前三组每行不超过 8 字。控制中文长度时以成品为准。

### hair · 5 列 × 4 行

> A square photoreal salon contact sheet. EXACTLY FIVE columns, FOUR rows, 20 equal photos. First three rows are fifteen different hairstyles. Match the original [outfit and background] and face in every cell. Center head and shoulders to mid chest, full hair visible with breathing room. In row one keep the entire hairstyle within the central 63 percent of each tile width for narrow portrait crops. Row one, left to right: [five strongest choices]. Row two: [five everyday alternatives]. Row three: [five contrasting styles less aligned with the goal]. Final row five distinct close-ups, still equal tiles: [profile of face framing layers], [temple detail], [rear side view of tie or nape], [ends and texture], [volume at roots]. Five columns in every row.

先写出 15 个明确不同的方案，按发长、分缝、刘海、纹理和扎法拉开差异。首排按窄长框裁切，先确认两侧轮廓未切断。三排分别用于最适合、普通、不建议。不要把同一发型换个名字重复使用。names 按行从左至右，每项不超过 6 字。details 各为细节名和操作建议。shape 填可见轮廓的近似描述。subtitle 写第一选择的具体理由。查看原照上的虚线，按实际脸型设置 oval，依次为容器左、上、宽、高的百分数，例如 [17,19,68,43]。

### makeup · 3 列 × 2 行

> Horizontal 3:2 contact sheet, exactly THREE columns and TWO rows, six equal square tiles. First five are the same person in the original clothes, with [original background], soft even light. Whole head with shoulders, face centered at the same scale. Top left: [main wearable look, specify brow, eye, blush, lipstick], direct front view, original hairstyle, natural detail. Top center: [look 1]. Top right: [look 2]. Bottom left: [look 3]. Bottom center: [look 4]. Bottom RIGHT tile only is a flat lay of five isolated products on solid warm ivory. Place powder compact, eyeshadow palette, mascara with wand, blush pan and open lipstick side by side in this exact order in a single horizontal row, evenly spaced, vertically centered within the middle 35 percent of that square. No packaging text.

左上格同时用于主图、试妆后和四个特写。原照有妆也只标「原照」。观察每种妆实际呈现的颜色和浓淡，写 tags 三个关键词、traits 三条特点、focus 三个重点、parts 眉眼鼻唇各两行、tips 五条操作、looks 四个名称、footer 一句具体做法。产品不同可设 products 五个短名。productEdges 是第六格内五件产品的六个水平边界，归一化到 0–1，取相邻物品间空隙，产品居中放置。若产品多一件或缺一件，先修正素材。

### outfit · 6 列 × 2 行，成品上五下六

> Single photorealistic lookbook, overall landscape aspect 1.12:1. EXACTLY two rows of SIX standing people each, twelve in total. Six equal columns perfectly aligned. Same individual, hairstyle, build, neutral front-facing pose, arms close to sides, same full body scale. Frame completely from hair through soles, 6 percent breathing space above hair and below feet. Warm light greige studio wall, sandy floor with faint soft shadow. Top row left to right: [five detailed outfits and one spare]. Bottom row left to right: [six detailed outfits]. Uniform lighting and camera distance. No props between people.

每套写清上装、下装、配色和鞋子，按用户目标选风格。第 1 行第 6 格作备用，成图不显示。names 和 ranks 只写实际展示的 11 项，标签限推荐、普通、慎选、避免。具体取舍以用户场合和搭配目标为准。subtitle 写最值得先试的搭配，tips 依次写上装、下装、鞋子、配饰，每项两句短语。没有全身照时不推断用户实际身材。

## 位置与验收

- 默认等分。若图格间隔不齐，在对应页面对象中设置 x、y 为整张素材各列、各行的分界数组，首尾为 0、1。例如 hair.x 是 [0,0.2,0.4,0.6,0.8,1]。穿搭若人物中心有偏移，可给 outfit.centers 填 12 个中心横坐标，按整图宽度归一化，含备用格。规则等分时删除样例 centers。人物鞋尖被裁时让生成素材上下多留白。
- 面部和妆容特写分别可设 face.boxes 六个矩形、makeup.boxes 四个矩形。矩形用 [左,上,右,下]，归一化到 0–1，针对单格。例如试妆图左眼在第一格 42% 宽、41% 高处，可用 [0.32,0.31,0.52,0.51]。hair.detailsBoxes 同理选取五个细节。三页各自可用 portraitBox 调整输入原照取景。矩形会等比填满容器，靠边时留足空间。
- 运行后若报 Check overflow，按提示缩短对应文案，换新目录重排。单页只需当前页字段和引用的图片，穿搭页排版只读取 outfit 素材。要验证安装，运行 node --check 检查两个脚本，再用一组素材执行 SKILL.md 的命令并目检最终 PNG。

## 整页模式

缺少本地排版条件、但内置生图能直接看到目标照片时，每页分别生成中文竖版海报。使用前述同人约束与本人的精简文案，明确要求 2:3、中文宋体大标题、黑体正文、无外框留白、无社交平台界面。给模型完整栏目和左右顺序。面部页用白底炭黑细线，顶部原照参考像、线稿、造型评分三栏，下接基础信息、面部特征、分项横条，六栏局部和建议。发型页用奶茶色，左上大头像，右上标题及第一排五款，下面两排各五款，末排五圆图。妆容页用杏粉色，左文右像占上四成，中部四局部和右侧对比，下部五产品、技巧和四风格。穿搭页用浅灰粉，标题与副标题下，上五下六全身图，豆沙粉、杏褐、灰三色标签，底部四条建议。重绘的原始造型标「原造型示意」。逐字检查，告知与固定模板的差异，勿承诺文字或身份完全一致。
