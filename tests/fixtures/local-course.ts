export const localCourse = {
  format: 'mathphys-course',
  version: 1,
  id: 'local-demo',
  files: {
    'course.yaml': 'id: local-demo\ntitle: 本地测试课程\nlanguage: zh-CN\nparts:\n  - id: basics\n    title: 基础\n    chapters: [first]\n',
    'first/chapter.yaml': 'id: first\nnumber: 1\ntitle: 第一章\nsections: [lesson]\n',
    'first/lesson/metadata.yaml': 'id: lesson\nnumber: 1\ntitle: 本地示例\nstatus: available\n',
    'first/lesson/lesson.md': '## 课程内容\n\n例公式 $x^2=4$。\n\n![离线图说明](https://example.invalid/test.png)\n',
  },
}
