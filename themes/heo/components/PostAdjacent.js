import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'

/**
 * 上一篇，下一篇文章
 * @param {prev,next} param0
 * @returns
 */
export default function PostAdjacent({ prev, next }) {
  const { locale } = useGlobal()

  if (!prev || !next || !siteConfig('HEO_ARTICLE_ADJACENT', null, CONFIG)) {
    return <></>
  }

  return (
    <div id='article-end'>
      <section className='pt-8 text-gray-800 items-stretch text-xs md:text-sm grid grid-cols-1 md:grid-cols-2 gap-4 m-1'>
        <SmartLink
          href={`/${prev.slug}`}
          passHref
          className='cursor-pointer justify-between space-y-2 px-5 py-5 rounded-xl bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] border dark:border-gray-600 dark:text-white hover:border-[var(--heo-color-primary)] dark:hover:border-[var(--heo-color-accent)] flex flex-col w-full duration-200'>
          <div className='flex justify-start items-center w-full text-gray-500 dark:text-gray-400'>
            {locale.COMMON.PREV_POST || '上一篇'}
          </div>
          <div className='text-base font-bold line-clamp-2'>{prev.title}</div>
        </SmartLink>
        <SmartLink
          href={`/${next.slug}`}
          passHref
          className='cursor-pointer justify-between space-y-2 px-5 py-5 rounded-xl bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] border dark:border-gray-600 dark:text-white hover:border-[var(--heo-color-primary)] dark:hover:border-[var(--heo-color-accent)] flex flex-col w-full duration-200'>
          <div className='flex justify-start items-center w-full text-gray-500 dark:text-gray-400'>
            {locale.COMMON.NEXT_POST || '下一篇'}
          </div>
          <div className='text-base font-bold line-clamp-2'>{next.title}</div>
        </SmartLink>
      </section>
    </div>
  )
}
