import { InputSingleFileView } from './file-upload.view'
import { FilePreviewView } from './file-preview.view'
import Text from '../text'
import type { CoreProps, InputSingleFileProps } from './types'
import { useMemo } from 'react'
import { Icons } from '../icons'
import ButtonIcon from '../button-icon'

const Core = (props: CoreProps) => {
  const { value, handleRemoveFile, previewComponentMap, ...inputProps } = props

  const fileType = useMemo(() => {
    if (!value || value.length === 0) return false

    return value[0].name.split('.').pop()?.toLowerCase() || ''
  }, [value])

  if (value && value?.length > 0 && fileType) {
    return (
      <div className="relative">
        <FilePreviewView
          file={value[0]}
          fileType={fileType}
          previewComponentMap={previewComponentMap}
        />

        <ButtonIcon
          type="button"
          icon={Icons.X}
          className="absolute top-2 right-2"
          onClick={handleRemoveFile}
        />
      </div>
    )
  }

  return <InputSingleFileView value={value} {...inputProps} />
}

function Component(props: InputSingleFileProps) {
  const { error, ...rest } = props

  return (
    <div className="flex flex-col gap-2">
      <Core {...rest} />

      {error && (
        <Text color="red" variant="label-small">
          {error}
        </Text>
      )}

      {/* {!hiddenFileActions && value && (
        <div
          className={`
          flex items-center gap-2 p-2
          border border-solid border-border-primary rounded-md
        `}
        >
          <Icons.Image className="w-10 h-10 fill-placeholder" />

          <div className="flex flex-col">
            <Text variant="label-medium">{value?.[0]?.name}</Text>

            <button
              type="button"
              onClick={handleRemoveFile}
              className={`p-0 m-0 cursor-pointer w-min truncate`}
            >
              <Text variant="label-small" color="red" className="hover:underline">
                Remover imagem
              </Text>
            </button>
          </div>
        </div>
      )} */}
    </div>
  )
}

export const InputSingleFile = Component
