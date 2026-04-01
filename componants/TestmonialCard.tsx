import { Testmonial } from '@/.next/types/interfaces'
import { QrCode } from 'lucide-react'
import Image from 'next/image'
import { FC } from 'react'

interface TestmonialCardProps extends Testmonial {
  
}

const TestmonialCard: FC<TestmonialCardProps> = ({imagUrl,name,reviow,rool}) => {
  return<article className='flexl flex-col items-center md:items-start gap-4 py-6 px-4 rounded-lg hover:bg-slate-800 capitalize'>
    <QrCode className='w-12 h-12 text-sky-600 '/>
    <p className='text-lg text-center md:text-start'>{reviow}</p>
    <div className='flex items-start gap-2 mt-2'>
        <Image src={imagUrl} width={40} height={40} alt={name} className='rounded-full object-contain'/>
        <div>
            <h4 className='text-slate-100 font-semibold tracking-wide'>{name}</h4>
            <small className='text-sky-600 font-semibold'>{rool}</small>
        </div>
    </div>

  </article>
}

export default TestmonialCard