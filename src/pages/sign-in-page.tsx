import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Link} from "react-router";
import {useState} from "react";
import {useSignInWithPassword} from "@/hooks/mutations/auth/use-sign-in-with-password.ts";
import useSignInWithOAuth from "@/hooks/mutations/auth/use-sign-in-with-oauth.ts";
import gitHubLogo from "@/assets/github-mark.svg";
import googleLogo from "@/assets/google.png";
import {toast} from "sonner";
import {generateErrorMessage} from "@/lib/error.ts";

export default function SignInPage() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const {mutate: signInWithPassword, isPending: isSignInWithPassword} = useSignInWithPassword({
        onError: (error) => {
            const message = generateErrorMessage(error);
            toast.error(message, {position: "top-center"});
            setPassword("");
        }
    });
    const {mutate: signInWithOAuth, isPending: isSignInWithOAuth} = useSignInWithOAuth({
        onError: (error) => {
            const message = generateErrorMessage(error);
            toast.error(error.message, {position: "top-center"})
        }
    });

    const handleSignInWithPasswordClick = () => {
        if (email.trim() === "" || password.trim() === "") return;

        signInWithPassword({email, password});
    }

    const handleSignInWithGitHubClick = () => {
        signInWithOAuth('github');
    }

    const handleSignInWithGoogleClick = () => {
        signInWithOAuth('google');
    }

    const isPending = isSignInWithPassword || isSignInWithOAuth;

    return (
        <div className={'flex flex-col gap-8'}>
            <div className={'text-xl font-bold'}>로그인</div>
            <div className={'flex flex-col gap-2'}>
                <Input disabled={isPending} value={email} onChange={e => setEmail(e.target.value)} className={'py-6'} type={'email'} placeholder={'example@google.com'}/>
                <Input disabled={isPending} value={password} onChange={e => setPassword(e.target.value)} className={'py-6'} type={'password'} placeholder={'password'}/>
            </div>
            <div className={'flex flex-col gap-2'}>
                <Button disabled={isPending} onClick={handleSignInWithPasswordClick} className={'w-full'}>로그인</Button>
                <Button disabled={isPending} onClick={handleSignInWithGoogleClick} className={'w-full'} variant={'outline'}>
                    <img src={googleLogo} alt={'google'} className={'w-4 h-4 '}/>
                    Google 계정으로 로그인
                </Button>
                <Button disabled={isPending} onClick={handleSignInWithGitHubClick} className={'w-full'} variant={'outline'}>
                    <img src={gitHubLogo} alt={'github'} className={'w-4 h-4 '}/>
                    GitHub 계정으로 로그인
                </Button>
            </div>
            <div className={'flex flex-col gap-2'}>
                <Link to={'/sign-up'} className={'text-muted-foreground hover:underline'}>계정이 없으신가요? 회원가입</Link>
                <Link to={'/forget-password'} className={'text-muted-foreground hover:underline'}>비밀번호를 잊으셨나요?</Link>
            </div>
        </div>
    )
}