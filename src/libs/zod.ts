import * as zod from 'zod'

import i18next from 'i18next'
import { zodI18nMap } from 'zod-i18n-map'
import translation from 'zod-i18n-map/locales/pt/zod.json'

i18next.init({
  lng: 'pt',
  resources: {
    pt: { zod: translation },
  },
})
zod.setErrorMap(zodI18nMap)

export const z = zod
export type Infer<T extends zod.ZodTypeAny> = zod.infer<T>
