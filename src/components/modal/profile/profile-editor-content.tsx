import type {Image, ProfileEntity} from "@/types.ts";
import defaultProfileImage from "@/assets/default-avatar.jpg";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {type ChangeEvent, useEffect, useRef, useState} from "react";
import {useUpdateProfile} from "@/hooks/mutations/profile/use-update-profile.ts";
import {toast} from "sonner";
import type {Session} from "@supabase/supabase-js";

interface ProfileEditorContentProps {
    profile: ProfileEntity;
    isOpen: boolean;
    close: () => void;
    session: Session | null;
}

export default function ProfileEditorContent({profile, isOpen, close, session}: ProfileEditorContentProps) {

    const {mutate: updateProfile, isPending: isUpdateProfilePending} = useUpdateProfile({
        onSuccess: () => {
            close();
        },
        onError: () => {
            toast.error("프로필 수정에 실패했습니다", {position: "top-center"});
        }
    });

    const [avatarImage, setAvatarImage] = useState<Image | null>(null);
    const [nickname, setNickname] = useState<string>("");
    const [bio, setBio] = useState<string>("");

    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!isOpen) URL.revokeObjectURL(avatarImage!.previewUrl)
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && profile) {
            setNickname(profile.nickname);
            setBio(profile.bio);
            setAvatarImage(null);
        }
    }, [isOpen, profile]);

    const handleSelectImage = (e: ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        const file = e.target.files[0];

        if (avatarImage) URL.revokeObjectURL(avatarImage.previewUrl)

        setAvatarImage({file, previewUrl: URL.createObjectURL(file)})
    }

    const handleUpdateClick = () => {
        if (nickname.trim() === "" || bio.trim() === "") return;
        updateProfile({
            userId: session!.user.id,
            nickname,
            bio,
            avatarImageFile: avatarImage?.file
        })
    }

    return <>
        <div className={'flex flex-col gap-2'}>
            <div className={'text-muted-foreground'}>프로필 이미지</div>
            <input disabled={isUpdateProfilePending} onChange={handleSelectImage} ref={fileInputRef} type={'file'} accept={'image/*'} className={'hidden'}/>
            <img onClick={() => {
                fileInputRef?.current?.click();
            }}
                 className={'h-20 w-20 cursor-pointer rounded-full object-full'}
                 src={avatarImage?.previewUrl || profile?.avatar_url || defaultProfileImage} alt={'avatar_img'}/>
        </div>

        <div className={'flex flex-col gap-2'}>
            <div className={'text-muted-foreground'}>닉네임</div>
            <Input disabled={isUpdateProfilePending} value={nickname} onChange={e => setNickname(e.target.value)}/>
        </div>

        <div className={'flex flex-col gap-2'}>
            <div className={'text-muted-foreground'}>소개</div>
            <Input disabled={isUpdateProfilePending} value={bio} onChange={e => setBio(e.target.value)}/>
        </div>

        <Button disabled={isUpdateProfilePending} onClick={handleUpdateClick} className={'cursor-pointer'}>수정하기</Button>
    </>
}
