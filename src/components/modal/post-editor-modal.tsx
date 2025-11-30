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

export default function PostEditorModal() {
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

    const handleCloseModal = () => {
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
    }

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
        }
    }, [content]);

    useEffect(() => {
        if (!isOpen) return;
        textareaRef.current?.focus();
        setContent("");
        setImages([]);
    }, [isOpen]);

    return <Dialog open={isOpen} onOpenChange={handleCloseModal}>
        <DialogContent className={'max-h-[90vh]'}>
            <DialogTitle>포스트 작성</DialogTitle>
            <textarea disabled={isCreatePostPending} ref={textareaRef} value={content} onChange={e => setContent(e.target.value)} className={'max-h-125 min-h-25 focus:outline-none'} placeholder={"내용을 작성해주세요."}/>
            <input onChange={handleSelectImages} ref={fileInputRef} type={'file'} accept={"image/*"} multiple className={'hidden'}/>
            {/*{images.length > 0 &&
				<Carousel>
					<CarouselContent>
                        {images.map(img =>
                            <CarouselItem className={'basis-2/5'} key={img.previewUrl}>
                                <div className={'relative'}>
                                    <img className={'h-full w-full rounded-sm object-cover'} src={img.previewUrl} alt={'미리보기'}/>
                                    <div onClick={() => handleDeleteImage(img)} className={'absolute top-0 right-0 m-1 cursor-pointer rounded-full bg-black/30 p-1'}>
                                        <XIcon className={'h-4 w-4 text-white'}/>
                                    </div>
                                </div>
                            </CarouselItem>)
                        }
					</CarouselContent>
				</Carousel>
            }*/}
            <PostImagePreview images={images} onRemove={handleDeleteImage}/>
            <Button onClick={() => fileInputRef.current?.click()} disabled={isCreatePostPending} variant={'outline'} className={'cursor-pointer'}>
                <ImageIcon/>
                이미지 추가
            </Button>
            <Button disabled={isCreatePostPending} onClick={handleCreatePostClick} className={'cursor-pointer'}>저장</Button>
        </DialogContent>
    </Dialog>
}