import React from 'react'
import Input from '../ui/Input'

function HeaderComponants() {
  return (
    <header className='bg-amber-200'>
        <nav className='flex items-center'>
            <div>
                <img src="/logoSite.png" width={200} alt="image logo site" />
            </div>
            <Input className="border-black border-2 rounded-2xl" placeholder='rechercher'/>
        </nav>
    </header>
  )
}

export default HeaderComponants
