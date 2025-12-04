import {Dialog, DialogContent, DialogTitle} from "@/components/ui/dialog.tsx";
import {useSession} from "@/store/session.ts";
import {useProfileData} from "@/hooks/queries/use-profile-data.ts";
import Fallback from "@/components/fallback.tsx";
import Loader from "@/components/loader.tsx";
import {useProfileEditorModal} from "@/store/profile-editor-modal.ts";
import ProfileEditorContent from "@/components/modal/profile/profile-editor-content.tsx";

export default function ProfileEditorModal(){
    const session = useSession();
    const {data: profile, error: fetchProfileError, isPending: isFetchProfilePending} = useProfileData(session?.user.id);

    const store = useProfileEditorModal();
    const { isOpen, actions: { close } } = store;

    return <Dialog open={isOpen} onOpenChange={close}>
        <DialogContent className={'flex flex-col gap-5'}>
            <DialogTitle>프로필 수정하기</DialogTitle>
            {fetchProfileError && <Fallback/>}
            {isFetchProfilePending && <Loader/>}
            {!fetchProfileError && !isFetchProfilePending && (<ProfileEditorContent profile={profile} isOpen={isOpen} close={close} session={session}/>)}
        </DialogContent>
    </Dialog>
}
