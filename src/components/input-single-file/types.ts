export type PreviewComponentMap = Record<
  string,
  React.ComponentType<{ fileType: string; file: File; src: string }>
>

export interface FilePreviewProps {
  file: File
  fileType: string
  previewComponentMap?: PreviewComponentMap
}

export interface FileFieldProps extends Omit<React.ComponentProps<'input'>, 'size' | 'value'> {
  value?: FileList
  allowedExtensions: string[]
  maxFileSizeInMB: number
}

export interface CoreProps extends Omit<FilePreviewProps, 'file' | 'fileType'>, FileFieldProps {
  handleRemoveFile?: () => void
}

export interface InputSingleFileProps
  extends CoreProps,
    Omit<FileFieldProps, 'file' | 'fileType' | 'value'> {
  value?: FileList
  error?: string
}
