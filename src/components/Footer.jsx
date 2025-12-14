import React from 'react'
import { RiFacebookBoxFill, RiInstagramFill, RiTwitchFill } from 'react-icons/ri'

const Footer = () => {
  return (
    <section className='max-w-7xl mx-auto'>
        <div className='flex flex-col md:flex-row justify-between items-center border-t-2 py-4'>
            <div className='flex space-x-6 mb-2'>
                <a href='https://www.https://www.facebook.com/'
                    target='blank'
                    rel='noopener noreferrer'
                    aria-label="visit our Facebook page">
                        <RiFacebookBoxFill />
                    </a>
                <a href='https://www.https://www.twitter.com/'
                    target='blank'
                    rel='noopener noreferrer'
                    aria-label="visit our Twitter page">
                        <RiTwitchFill />
                    </a>
                <a href='https://www.https://www.Instagram.com/'
                    target='blank'
                    rel='noopener noreferrer'
                    aria-label="visit our Instagram page">
                        <RiInstagramFill />
                    </a>
            </div>
            <p className='text-sm'>&copy; 2024 VastuSpaze. All rights reserved</p>
        </div>
    </section>
  )
}

export default Footer