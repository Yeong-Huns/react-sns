import {Carousel, CarouselContent, CarouselItem} from "@/components/ui/carousel.tsx";

interface EditPostImagePreviewProps {
    imageUrls: string[] | null;
}

export default function EditPostImagePreview({imageUrls}: EditPostImagePreviewProps) {
    return (
        <Carousel>
            <CarouselContent>
                {imageUrls?.map(url =>
                    <CarouselItem className={'basis-2/5'} key={url}>
                        <div className={'relative'}>
                            <img className={'h-full w-full rounded-sm object-cover'} src={url} alt={'미리보기'}/>
                        </div>
                    </CarouselItem>)
                }
            </CarouselContent>
        </Carousel>
    )
}
