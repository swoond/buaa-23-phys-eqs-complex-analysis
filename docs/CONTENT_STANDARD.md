# 教材内容规范

每门课位于 content/courses 下，用 course.yaml 列出有序篇章与章节。chapter.yaml 列出小节 ID。每个小节包含 metadata.yaml，开放时增加 lesson.md，并把 status 改为 available。路径与声明 ID 必须一致。标题、顺序和教学状态在元数据中维护。

正文使用简体中文，先写问题引入和前置知识，再写定义、条件、推导、例题、小结与练习。二级标题进入本节目录。同一小节的二级标题应唯一。行内公式用单个美元符号，行间公式用两个美元符号作为定界符。

教材可用 definition、theorem、example、note、proof、solution 六种容器指令。进阶推导和参考解答可折叠。以 §1.1 的 Markdown 为例，通过 experiment 指令嵌入实验，并在 metadata.yaml 中声明对应 ID。

发布前核查符号、假设、关键步骤、例题答案及引用。复用可核查的出处，正文使用原创表述。

## 教材对照

- 课程保留用户选定的 13 章、53 节的原编号。按用户要求在第九章末增加原创补充节 §9.5，合计 54 节。梁昆淼编《数学物理方法》第五版的出版社公开目录用于核对原章节组织和术语。 [高等教育出版社目录](https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=61704c84938b7cc2960edca7)
- Mary L. Boas 的 Mathematical Methods in the Physical Sciences 第三版用作问题组织的补充参考。可对读第 1 章的级数与幂级数、第 2 和 14 章的复数与复函数、第 7 章的傅里叶方法，以及第 8、12、13 章的常微分方程、特殊函数与偏微分方程。 [Wiley 配套目录](https://bcs.wiley.com/he-bcs/Books?action=contents&bcsId=2585&itemId=0471198269)

本轮根据两本书的公开章节结构扩充各节的原创推导和算例，已有的公开公式与讲义引用仍列在对应小节中。

## 本地课程包

在「课程总览」导入 JSON。顶层包含 format、version、id 和 files，id 与课程 YAML 相同。files 以课程内部相对路径为键，值为 UTF-8 文本。路径按下例组织。正文里的本地实验要在元数据中声明并由应用预先注册。

~~~json
{
  "format": "mathphys-course",
  "version": 1,
  "id": "local-demo",
  "files": {
    "course.yaml": "id: local-demo\ntitle: 自编数学课\nlanguage: zh-CN\nparts:\n  - id: basics\n    title: 基础\n    chapters: [first]\n",
    "first/chapter.yaml": "id: first\nnumber: 1\ntitle: 第一章\nsections: [lesson]\n",
    "first/lesson/metadata.yaml": "id: lesson\nnumber: 1\ntitle: 示例节\nstatus: available\n",
    "first/lesson/lesson.md": "## 示例\n\n公式 $x^2=4$。"
  }
}
~~~
