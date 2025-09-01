import { memo, useCallback } from 'react'

import Container from './container'
import { Logo } from './logo'
import InputText from './input-text'
import { Icons } from './icons'
import Button from './button'
import Divider from './divider'
import { debounce } from '../helpers/functions'
import { PhotoNewDialog } from '../context/photo/components/photo-new-dialog'
import { AlbumNewDialog } from '../context/album/components/album-new-dialog'
import { usePhotos } from '../context/photo/hooks/use-photos'

import { Link, useLocation } from 'react-router'
import cx from 'classnames'

interface MainHeaderProps extends React.ComponentPropsWithoutRef<'header'> {}

const Component = (props: MainHeaderProps) => {
  const { className, ...rest } = props

  const { pathname } = useLocation()

  const { filters } = usePhotos()

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchPhotos = useCallback(
    debounce((value: string) => {
      filters.setQ(value)
    }, 1000),
    [],
  )

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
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

      <div>
        {pathname == '/' && (
          <InputText icon={Icons.Search} placeholder="Buscar fotos" onChange={handleInputChange} />
        )}
      </div>

      <Divider orientation="vertical" />

      <PhotoNewDialog>
        <Button variant="primary">Nova foto</Button>
      </PhotoNewDialog>

      <AlbumNewDialog trigger={<Button variant="secondary">Criar álbum</Button>} />
    </Container>
  )
}

export const MainHeader = memo(Component)
