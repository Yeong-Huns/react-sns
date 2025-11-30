import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Link} from "react-router";
import {useState} from "react";
import {useSignUp} from "@/hooks/mutations/auth/use-sign-up.ts";
import {generateErrorMessage} from "@/lib/error.ts";
import {toast} from "sonner";

export default function SignUpPage() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const {mutate: signUp, isPending: isSignUpPending} = useSignUp({
        onError: (error) => {
            const message = generateErrorMessage(error)
            toast.error(message, {position: "top-center"});
            setPassword("");
        }
    });

    const handleSignUpClick = () => {
        if (email.trim() === "" || password.trim() === "") return;

        signUp({email, password});
    }

    return (
        <div className={'flex flex-col gap-8'}>
            <div className={'text-xl font-bold'}>회원가입</div>
            <div className={'flex flex-col gap-2'}>
                <Input disabled={isSignUpPending} value={email} onChange={e => setEmail(e.target.value)} className={'py-6'} type={'email'} placeholder={'example@google.com'}/>
                <Input disabled={isSignUpPending} value={password} onChange={e => setPassword(e.target.value)} className={'py-6'} type={'password'} placeholder={'password'}/>
            </div>
            <div>
                <Button disabled={isSignUpPending} onClick={handleSignUpClick} className={'w-full'}>회원가입</Button>
            </div>
            <div>
                <Link to={'/sign-in'} className={'text-muted-foreground hover:underline'}>이미 계정이 있으신가요? 로그인</Link>
            </div>
        </div>
    )
}