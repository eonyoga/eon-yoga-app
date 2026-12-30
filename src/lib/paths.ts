/** GitHub Pages 하위 경로까지 포함한 에셋 경로 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
