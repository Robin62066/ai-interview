import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import React from 'react'
import { Button } from './ui/button'
import Link from 'next/link'
import Image from 'next/image'

const Header = () => {
  return (
    <nav className='fixed top-0 inset-x-0 z-50 flex items-center justify-between px-10 py-3 border-b border-white/7'>
        {/* Logo */}
        <Link href={"/"}>
        <Image src = {"/logo.png"} alt = "Ai Interview logo" width = {50} height = {50} className='h-11 w-auto'/>
        </Link>

        {/* rederectional logic */}

        {/* Signin */}
        <div className='flex items-center gap-3'>
            <Show when="signed-out">
                {/* Links */}


                {/* credits */}
                <SignInButton >
                    <Button variant='ghost'>Sign In</Button>
                </SignInButton>
                <SignUpButton >
                    <Button variant='gold'>Get Started</Button>
                </SignUpButton>
            </Show>

            <Show when="signed-in">
                <UserButton/>
            </Show>

        </div>
    </nav>
  )
}

export default Header