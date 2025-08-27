import { Link } from 'react-router'
import cx from 'classnames'

import Container from './container'
import { Logo } from './logo'
import InputText from './input-text'
import { Icons } from './icons'
import Button from './button'
import Divider from './divider'
import { useCallback, useState } from 'react'
import { debounce } from '../helpers/functions'
import { PhotoNewDialog } from '../context/photo/components/photo-new-dialog'
import { AlbumNewDialog } from '../context/album/components/album-new-dialog'

interface MainHeaderProps extends React.ComponentPropsWithoutRef<'header'> {}

export function MainHeader(props: MainHeaderProps) {
  const { className, ...rest } = props

  const [inputValue, setInputValue] = useState('')

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchPhotos = useCallback(
    debounce((value: string) => {
      console.log('Fetching photos for:', value)
    }, 300),
    [],
  )

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(event.target.value)
    fetchPhotos(event.target.value)
  }

  return (
    <Container
      as="header"
      className={cx(`grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-4 px-0`, className)}
      {...rest}
    >
      <Link to="/">
        <Logo className="h-5" />
      </Link>

      <InputText
        icon={Icons.Search}
        placeholder="Buscar fotos"
        value={inputValue}
        onChange={handleInputChange}
      />

      <Divider orientation="vertical" />

      <PhotoNewDialog trigger={<Button variant="primary">Nova foto</Button>} />

      <AlbumNewDialog trigger={<Button variant="secondary">Criar álbum</Button>} />
    </Container>
  )
}
