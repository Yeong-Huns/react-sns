import {Button} from "@/components/ui/button.tsx";
import {useOpenEditPostEditorModal} from "@/store/post-editor-modal.ts";
import type {PostEntity} from "@/types.ts";


export default function EditPostButton(props: PostEntity) {
    const openPostEditorModal = useOpenEditPostEditorModal();

    const handelButtonClick = () => {
        openPostEditorModal({
            postId: props.id,
            content: props.content,
            imageUrls: props.image_urls,
        });
    }

    return (
        <Button onClick={handelButtonClick} className="cursor-pointer" variant={"ghost"}>
            수정
        </Button>
    )
}
