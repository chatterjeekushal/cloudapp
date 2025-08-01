
import { v2 as cloudinary } from "cloudinary";
import { NextResponse, NextRequest } from "next/server";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});


export const POST = async (req: Request) => {

    const { public_id } = await req.json();

    try {

        if (!public_id) {
            return NextResponse.json({ message: "No public id found" }, { status: 400 })
        }

        const result = await cloudinary.uploader.destroy(public_id)

        return NextResponse.json({ message: "Image deleted" }, result)

    } catch (error) {
        console.log(error)
    }
}
