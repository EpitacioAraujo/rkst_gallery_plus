import { useMemo } from 'react'
import type { FilePreviewProps } from './types'

export const FilePreviewView = (props: FilePreviewProps) => {
  const { file, fileType, previewComponentMap } = props

  const PreviewComponent = useMemo(
    () => previewComponentMap?.[fileType],
    [fileType, previewComponentMap],
  )

  const src = useMemo(() => URL.createObjectURL(file), [file])

  return PreviewComponent ? <PreviewComponent fileType={fileType} file={file} src={src} /> : null
}
