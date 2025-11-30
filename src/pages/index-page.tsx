import CreatePostButton from "@/components/post/create-post-button.tsx";

export default function IndexPage() {
    return (
        <div className={'flex flex-col gap-10'}>
            <CreatePostButton/>
        </div>
    )
}