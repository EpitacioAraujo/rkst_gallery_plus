import { tv } from 'tailwind-variants'

export const imageVariants = tv({
  base: `
    rounded-lg overflow-hidden
  `,
})

const imgVariants = tv({
  base: 'w-full h-auto object-cover',
})

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  imgClassName?: string
}

export default function Image(props: ImageProps) {
  const { className, imgClassName, ...rest } = props
  return (
    <div className={imageVariants({ className })}>
      <img className={imgVariants({ className: imgClassName })} {...rest} />
    </div>
  )
}
