import { InputSingleFileView } from './file-upload.view'
import { FilePreviewView } from './file-preview.view'
import Text from '../text'
import type { CoreProps, InputSingleFileProps } from './types'
import { Icons } from '../icons'

const Core = (props: CoreProps) => {
  const { value, previewComponentMap, ...inputProps } = props

  console.log(value)

  if (value) {
    const fileType = value[0].name.split('.').pop()?.toLowerCase() || ''

    return (
      <FilePreviewView
        file={value[0]}
        fileType={fileType}
        previewComponentMap={previewComponentMap}
      />
    )
  }

  return <InputSingleFileView value={value} {...inputProps} />
}

function Component(props: InputSingleFileProps) {
  const { error, hiddenFileActions, handleRemoveFile, ...rest } = props

  const value = rest.value
  return (
    <div className="flex flex-col gap-2">
      <Core value={value} {...rest} />

      {error && (
        <Text color="red" variant="label-small">
          {error}
        </Text>
      )}

      {!hiddenFileActions && value && (
        <div
          className={`
          flex items-center gap-2 p-2
          border border-solid border-border-primary rounded-md
        `}
        >
          <Icons.Image className="w-10 h-10 fill-placeholder" />

          <div className="flex flex-col">
            <Text variant="label-medium">{value[0].name}</Text>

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
      )}
    </div>
  )
}

export const InputSingleFile = Component
