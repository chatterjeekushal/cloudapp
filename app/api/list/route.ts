
import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
    api_key: process.env.CLOUDINARY_API_KEY!,
    api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export const GET = async () => {
    try {
        const folder = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || 'default_folder';

        const resource = await cloudinary.search
            .expression(`folder:${process.env.FOLDER_NAME}`)
            .sort_by('created_at', 'desc')
            .max_results(30)
            .execute();

        return NextResponse.json(resource.resources);
    } catch (error) {
        console.error("Error fetching Cloudinary resources:", error);
        return NextResponse.json({ message: "Failed to fetch resources", error: (error as Error).message }, { status: 500 });
    }
};
