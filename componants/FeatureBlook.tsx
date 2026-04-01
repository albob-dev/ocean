import { Features } from '@/.next/types/interfaces'
import Image from 'next/image'
import { FC } from 'react'
import Heading from '@/componants/Heading'

interface FeatureBlookProps extends Features {
  isReversed?: boolean
}

const FeatureBlook: FC<FeatureBlookProps> = ({title,content,imageUrl}) => {
  return <article className='flex flex-col lg:flex-row items-center justify-between gap-8'>
    <Image src={imageUrl} width={370} height={370} alt='feature' className='basis-5/12 shadow-lg w-full'/>
    <div className='basis-6/12 flex flex-col md:text-center lg:text-start gap-4 md:gap-6'>
    <Heading title={title}/>
    <p className='lg:max-w-[40rem] '>{content}</p>
    </div>
  </article>
}

export default FeatureBlook