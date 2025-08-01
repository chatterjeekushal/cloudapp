
import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

export const POST = async (req: Request) => {

    try {
        const formdata = await req.formData()
        const file = formdata.get('file') as File

        if (!file) {
            return NextResponse.json({ message: "No file found" }, { status: 400 })
        }

        const arraybuffer = await file.arrayBuffer()
        const buffer = Buffer.from(arraybuffer)

        const uplordresult = await new Promise((resolve, reject) => {

            const stream = cloudinary.uploader.upload_stream({
                folder: process.env.FOLDER_NAME,
                resource_type: "auto",
            }, (err, result) => {
                if (err) {
                    reject(err)
                } else {
                    resolve(result)
                }
            })

            stream.end(buffer)

        })

        console.log(uplordresult)

        return NextResponse.json(uplordresult)
    } catch (error) {

        console.log(error)
        return NextResponse.json({ message: "Something went wrong uploading" }, { status: 500 })

    }

}