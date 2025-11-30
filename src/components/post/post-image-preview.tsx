import type {Image} from "@/types.ts";
import {Carousel, CarouselContent, CarouselItem} from "@/components/ui/carousel.tsx";
import {XIcon} from "lucide-react";

interface PostImagePreviewProps {
    images: Image[];
    onRemove: (image: Image) => void;
}

export default function PostImagePreview({ images, onRemove }: PostImagePreviewProps) {
    if(images.length === 0) return null;

    return (
        <Carousel>
            <CarouselContent>
                {images.map(img =>
                    <CarouselItem className={'basis-2/5'} key={img.previewUrl}>
                        <div className={'relative'}>
                            <img className={'h-full w-full rounded-sm object-cover'} src={img.previewUrl} alt={'미리보기'}/>
                            <div onClick={() => onRemove(img)} className={'absolute top-0 right-0 m-1 cursor-pointer rounded-full bg-black/30 p-1'}>
                                <XIcon className={'h-4 w-4 text-white'}/>
                            </div>
                        </div>
                    </CarouselItem>)
                }
            </CarouselContent>
        </Carousel>
    )
}