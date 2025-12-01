import {Dialog, DialogContent, DialogTitle} from "@/components/ui/dialog.tsx";
import {Button} from "@/components/ui/button.tsx";
import {ImageIcon} from "lucide-react";
import {usePostEditorModal} from "@/store/post-editor-modal.ts";
import {type ChangeEvent, useEffect, useRef, useState} from "react";
import useCreatePost from "@/hooks/mutations/post/use-create-post.ts";
import {toast} from "sonner";
import type {Image} from "@/types.ts";
import PostImagePreview from "@/components/post/post-image-preview.tsx";
import {useSession} from "@/store/session.ts";
import {useOpenAlertModal} from "@/store/alert-modal.ts";

export default function PostEditorModal() {
    const openAlertModal = useOpenAlertModal();
    const session = useSession();
    const {isOpen, close} = usePostEditorModal();

    const {mutate: createPost, isPending: isCreatePostPending} = useCreatePost({
        onSuccess: () => {
            close();
        },
        onError: () => {
            toast.error("포스트 생성에 실패했습니다.", {position: "top-center"});
        }
    });

    const [content, setContent] = useState<string>("");
    const [images, setImages] = useState<Image[]>([])

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
        }
    }, [content]);

    useEffect(() => {
        if (!isOpen) {
            /* 이미지 캐시 삭제 */
            images.forEach(img => URL.revokeObjectURL(img.previewUrl));
            return;
        }
        textareaRef.current?.focus();
        setContent("");
        setImages([]);
    }, [isOpen]);

    const handleCloseModal = () => {
        if(content !== "" || images.length > 0) {
            openAlertModal({
                isOpen: true,
                title: "게시글 작성이 마무리 되지 않았습니다.",
                description: "이 화면에서 나가면 작성중이던 내용이 사라집니다.",
                onPositive: () => close(),
            })
            return
        }
        close();
    }

    const handleCreatePostClick = () => {
        if (content.trim() === "") return;
        createPost({content, images: images.map(img => img.file), userId:session!.user.id});
        close();
    }

    const handleSelectImages = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);

            files.forEach(file => {
                setImages((prev) => [...prev, {file, previewUrl: URL.createObjectURL(file)}]);
            });
        }

        e.target.value = "";
    }

    const handleDeleteImage = (image: Image) => {
        setImages(prev => prev.filter(img => img.previewUrl !== image.previewUrl));
        URL.revokeObjectURL(image.previewUrl);
    }

    return <Dialog open={isOpen} onOpenChange={handleCloseModal}>
        <DialogContent className={'max-h-[90vh]'}>
            <DialogTitle>포스트 작성</DialogTitle>
            <textarea disabled={isCreatePostPending} ref={textareaRef} value={content} onChange={e => setContent(e.target.value)} className={'max-h-125 min-h-25 focus:outline-none'} placeholder={"내용을 작성해주세요."}/>
            <input onChange={handleSelectImages} ref={fileInputRef} type={'file'} accept={"image/*"} multiple className={'hidden'}/>
            <PostImagePreview images={images} onRemove={handleDeleteImage}/>
            <Button onClick={() => fileInputRef.current?.click()} disabled={isCreatePostPending} variant={'outline'} className={'cursor-pointer'}>
                <ImageIcon/>
                이미지 추가
            </Button>
            <Button disabled={isCreatePostPending} onClick={handleCreatePostClick} className={'cursor-pointer'}>저장</Button>
        </DialogContent>
    </Dialog>
}
