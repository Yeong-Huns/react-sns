import supabase from "@/lib/supabase.ts";
import {BUCKET_NAME} from "@/lib/constant.ts";

export async function uploadImage({file, filePath}: {file: File, filePath: string}) {
    const {data ,error} = await supabase.storage.from(BUCKET_NAME).upload(filePath, file);

    if(error) throw error;

    const { data: {publicUrl}} = supabase.storage.from(BUCKET_NAME).getPublicUrl(data.path);

    return publicUrl;
}

export async function deleteImagesInPath(filePath: string) {
    const {data: files ,error: fetchFilesError } = await supabase.storage
        .from(BUCKET_NAME)
        .list(filePath);

    if(!files || files.length === 0) return;

    if(fetchFilesError) throw fetchFilesError;

    const { error: removeError } = await supabase.storage.from(BUCKET_NAME).remove(
        files.map(file => `${filePath}/${file.name}`)
    );

    if(removeError) throw removeError;
}
