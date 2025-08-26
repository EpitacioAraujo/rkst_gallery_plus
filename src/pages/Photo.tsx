import { useParams } from 'react-router'
import Text from '../components/text'

export function Photo() {
  const { id } = useParams()

  return <Text>Foto: {id}</Text>
}
