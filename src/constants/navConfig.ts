export type NavConfig = {
    name?: string;
    value?: string;
    path: string;
    parentKeys?: string[];
    hideInMenu?: boolean;
    redirect?: string;
    children?: NavConfig[];
}
export const navConfig: NavConfig[] = [
    {
        name: '文件预览',
        value: 'filePreview',
        path: '/filePreview',
        children: [
            {
                name: 'markdown',
                value: 'markdown',
                path: '/filePreview/markdown',
                parentKeys: ['filePreview'],
            },
            {
                name: '代码编辑器',
                value: 'codemirror',
                path: '/filePreview/codemirror',
                parentKeys: ['filePreview'],
            },
        ],
    },
]
