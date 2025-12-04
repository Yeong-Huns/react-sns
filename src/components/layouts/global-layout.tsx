import {Link, Outlet} from "react-router";

import logo from "@/assets/react.svg";
import profile from "@/assets/default-avatar.jpg";
import {SunIcon} from "lucide-react";
import ProfileButton from "@/components/layouts/header/profile-button.tsx";

export default function GlobalLayout() {
    return (
        <div className={'flex flex-col min-h-screen'}>
            <header className={'h-15 border-b'}>
                <div className={'flex justify-between h-full max-w-175 w-full m-auto px-4'}>
                    <Link to={'/'} className={'flex gap-2 items-center'}>
                        <img src={logo} alt={'logo'} className={'h-5'}/>
                        <div className={'font-bold'}>React Birds</div>
                    </Link>
                    <div className={'flex gap-5 items-center'}>
                        <div className={'hover:bg-muted cursor-pointer rounded-full p-2'}>
                            <SunIcon/>
                        </div>
                        <ProfileButton/>
                    </div>
                </div>
            </header>
            <main className={'flex-1 m-auto w-full max-w-175 border-x px-4 py-6'}>
                <Outlet/>
            </main>
            <footer className={'text-muted-foreground text-center border-t py-10 '}>
                @yeonghun-kim
            </footer>
        </div>
    )
}
