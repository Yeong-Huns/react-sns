import {PlusCircleIcon} from "lucide-react";
import {useOpenCreatePostEditorModal} from "@/store/post-editor-modal.ts";

export default function CreatePostButton() {
    const openPostEditorModal = useOpenCreatePostEditorModal();

    return <div onClick={openPostEditorModal} className={'bg-muted text-muted-foreground rounded-xl cursor-pointer px-6 py-4'}>
        <div className={'flex justify-between items-center gap-2'}>
            <div>게시글을 작성해주세요.</div>
            <PlusCircleIcon className={'h-5 w-5'}/>
        </div>
    </div>
}