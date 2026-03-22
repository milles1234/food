import {NextRequest, NextResponse} from "next/server"
import {z} from "zod"

const CreateUserSchema = z.object({
    username: z.string(),

})

export async function POST(req: NextRequest) {
    try{
        const data = CreateUserSchema.parse(await req.json())
    }catch(e){
        return NextResponse.json({
            message: "Error in creatign user"
        },{
            status: 400
        })
    }
}

