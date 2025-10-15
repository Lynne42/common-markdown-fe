
## 安装依赖

首先需要去安装相应的依赖

```sh
# 渲染markdown文件
pnpm add react-markdown remark-gfm github-markdown-css

# 如果需要渲染公式
pnpm add remark-math rehype-katex katex

# 如果需要渲染MDX文件
pnpm add @mdx-js/loader @mdx-js/react 

## 在next.js项目中直接引用mdx文件
pnpm add @next/mdx 
```
## 纯md文件
- react-markdown:
使用react-markdown来渲染markdown

- remark-gfm:
支持 GFM 表格 / 任务列表, 支持 GitHub 风格 Markdown

- github-markdown-css:
使用github的markdown样式

## 包含公式
- remark-math:
识别并渲染公式语法 $...$ / $$...$$

- rehype-katex:
把公式 AST 转成 HTML 节点

- katex/dist/katex.min.css:
提供公式中字体、排版、行距等样式


## 非next.js项目中渲染.mdx文件
- @mdx-js/loader
把 .mdx 文件编译成 React 组件

- @mdx-js/react
在运行时渲染 MDX 内容

## next.js项目中渲染.mdx文件
- @next/mdx
Next.js 的官方 MDX 插件， 让 Next.js 识别 .mdx 文件。

自动配置好 @mdx-js/loader，可以在 next.config.mjs 中启用它

## 使用案例: 
```ts
import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import 'github-markdown-css/github-markdown.css';
import 'index.css'


interface Props {
  content: string;
}

const MarkdownRenderer: React.FC<Props> = ({
  content,
}) => {
    return (
        <div className="markdown-body ">
            <div className="markdown-body-normal">
                <Markdown
                    remarkPlugins={[remarkGfm, remarkMath]}
                    rehypePlugins={[rehypeKatex]}>
                    {content}
                </Markdown>
            </div>
        </div>
    );
};
export default MarkdownRenderer;

```

# markdown文件

# 高斯分布与对数概率解析

## 如何通过 Given 求 Log Probability

在统计学和机器学习领域，对数概率（log probability）是指概率值的自然对数形式，因其在数学运算上的便捷性（如将乘法转换为加法）而常被采用。当给定一组观测值（例如 `given = [-2., -1., 0., 1., 2.]`），并希求其在一个高斯分布下的对数概率时，可以遵循以下步骤：

## 高斯分布简介（Normal Distribution）

高斯分布（也称为正态分布）是一种常见的连续概率分布。它在自然界中广泛出现，并且在许多统计分析和机器学习算法中被用作模型的基础。其形状由两个参数确定：均值（μ）和标准差（σ）。均值决定了曲线的中心位置，而标准差则控制了曲线的宽度或“胖瘦”。如果一个随机变量 X 服从均值为 μ、方差为 σ² 的高斯分布，则我们写作 X ~ N(μ, σ²)。

# 高斯概率密度函数（Probability Density Function, PDF）

一维高斯分布的概率密度函数表达式为：

$$
[ f(x|\mu,\sigma^2) = \frac{1}{\sqrt{2\pi\sigma^2}} e^{-\frac{(x-\mu)^2}{2\sigma^2}} ]
$$

$$
其中，(x) 是变量值，(\mu) 是均值，(\sigma^2) 是方差。
$$

# 对数概率密度函数（Log PDF）

对上述 PDF 取自然对数，得到：

$$
[ \log(f(x|\mu,\sigma^2)) = -\frac{1}{2}\log(2\pi\sigma^2) - \frac{(x-\mu)^2}{2\sigma^2} ]
$$

# 计算流程
对于每一个给定值 (x_i) 和一个特定的高斯分布（由均值 (\mu_j)
和标准差 (\sigma_j) 定义），计算其对数概率的步骤包括：

$$
1. 计算偏差平方：((x_i - \mu_j)^2)。
$$

$$
2. 标准化项：计算 (-\frac{1}{2}\log(2\pi\sigma_j^2))。
$$

$$
3. 组合两者：将偏差平方项除以 (2\sigma_j^2) 后，加上标准化项，即得对数概率。
$$

# 实际应用示例

在我们的示范应用中，通过一组参数 `(means=[0., 1., 2., 3., 4.], stds=[1., 1.5, 2., 2.5, 3.], given=[-2., -1., 0., 1., 2.])`，对 given 中每一个给定值，针对不同均值（means）和标准差(stds)的高斯分布，计算对应的对数概率 log_prob。

# 结果解析

示范应用中，结果图像显示了多个高斯分布的概率密度函数以及它们与给定值的对数概率比较。假设我们使用参数 `(means=[0., 1., 2., 3., 4.], stds=[1., 1.5, 2., 2.5, 3.], given=[-2., -1., 0., 1., 2.])`。

【左上角的图】表展示了不同均值和标准差的高斯分布的概率密度函数。每个颜色代表不同的分布，其中蓝色表示均值为 0、标准差为 1 的分布，橙色表示均值为 1、标准差为 1.5 的分布，绿色表示均值为 2、标准差为 2 的分布，紫色表示均值为 3、标准差为 2.5 的分布，最后红色表示均值为 4、标准差为 3 的分布。x 轴表示可能的取值范围，y 轴表示相应的概率密度。

【右上角的图】表显示了这些高斯分布对于给定值的绝对对数概率差异。这表明当给定特定值时，各个分布之间的对数概率差异有多大。例如，在 x=0 附近，所有分布的对数概率非常接近，而在 x=4 附近，红色分布具有最高的对数概率。

【左下角的图】表类似于左上角的图表，但使用 PyTorch 库计算概率密度函数。我们可以看到结果与 Zhusuan 库的结果相似。

【右下角的图】表显示了 Zhusuan 和 PyTorch 库计算的对数概率的比较。这里，蓝色柱状图表示 Zhusuan 库计算的对数概率，绿色柱状图表示 PyTorch 库计算的对数概率。可以看出，两者的结果几乎完全相同。

总之，这些图表提供了关于不同高斯分布如何响应给定值的信息，并展示了两种不同库在计算概率方面的表现一致性。

