import logo from "@/assets/react.svg";

export default function GlobalLoader() {
    return <div className={'h-screen w-screen bg-muted flex flex-col items-center justify-center'}>
        <div className={'flex items-center gap-4 mb-15 animate-bounce'}>
            <img src={logo} alt={'logo'} className={'w-10'}/>
            <div className={'text-2xl font-bold'}>React Birds</div>
        </div>
    </div>
}
