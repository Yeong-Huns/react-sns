import {useProfileData} from "@/hooks/queries/use-profile-data.ts";
import Fallback from "@/components/fallback.tsx";
import Loader from "@/components/loader.tsx";
import defaultProfileImage from "@/assets/default-avatar.jpg";
import {useSession} from "@/store/session.ts";
import EditProfileButton from "@/components/profile/edit-profile-button.tsx";


export default function ProfileInfo({userId}: {userId: string}) {
    const session = useSession();
    const {data: profile, error: fetchProfileError , isPending: isFetchProfilePending } = useProfileData(userId);

    const isMine = userId === session?.user.id;

    if(fetchProfileError) return <Fallback/>
    if(isFetchProfilePending) return <Loader/>

    return <div className={'flex flex-col items-center justify-center gap-5'}>
        <img className={'h-30 w-30 rounded-full'} src={profile.avatar_url || defaultProfileImage} alt={'t'}/>
        <div className={'text-xl font-bold'}>{profile.nickname}</div>
        <div className={'text-muted-foreground'}>{profile.bio}</div>
        {isMine && <EditProfileButton/>}
    </div>
}
