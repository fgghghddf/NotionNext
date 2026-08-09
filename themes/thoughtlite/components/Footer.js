import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import BeiAnSite from '@/components/BeiAnSite'
import CopyRightDate from '@/components/CopyRightDate'
import { siteConfig } from '@/lib/config'

const NOTION_NEXT_REPO = 'https://github.com/tangly1024/NotionNext'
const UPSTREAM_REPO = 'https://github.com/tuyuritio/astro-theme-thought-lite'
const UPSTREAM_AUTHOR = 'https://github.com/tuyuritio'

export const Footer = () => {
  const author = siteConfig('AUTHOR')
  const authorLink = siteConfig('AUTHOR_LINK') || '/about'

  return (
    <footer className='tl-footer relative z-10 mt-auto w-full px-4 py-8 text-sm'>
      <div className='mx-auto flex max-w-3xl flex-col items-center gap-2 text-center'>
        <div className='flex items-center gap-2 text-[var(--tl-text)]'>
          <CopyRightDate />
          {author && (
            <>
              <span aria-hidden='true'>·</span>
              <a
                href={authorLink}
                className='font-medium text-[var(--tl-text)] hover:text-[var(--tl-accent)]'>
                {author}
              </a>
            </>
          )}
        </div>
        <div className='flex flex-wrap items-center justify-center gap-x-2 text-xs text-[var(--tl-muted)]'>
          <span>
            Powered by{' '}
            <a
              className='hover:text-[var(--tl-accent)] hover:underline'
              href={NOTION_NEXT_REPO}
              target='_blank'
              rel='noopener noreferrer'>
              NotionNext
            </a>
          </span>
          <span aria-hidden='true'>·</span>
          <span>
            <a
              className='hover:text-[var(--tl-accent)] hover:underline'
              href={UPSTREAM_REPO}
              target='_blank'
              rel='noopener noreferrer'>
              ThoughtLite
            </a>{' '}
            theme by{' '}
            <a
              className='hover:text-[var(--tl-accent)] hover:underline'
              href={UPSTREAM_AUTHOR}
              target='_blank'
              rel='noopener noreferrer'>
              tuyuritio
            </a>
          </span>
          <BeiAnSite />
          <BeiAnGongAn />
        </div>
      </div>
    </footer>
  )
}
