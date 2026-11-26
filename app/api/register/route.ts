import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request:Request){
    try{
        let body:unknown;

        try{
            body = await request.json();
        }catch{
            return NextResponse.json({
                message:"Invalid Response"
            },{
                status:400
            })
        }
        const result = registerSchema.safeParse(body);
        if(!result.success){
            return NextResponse.json({
                message:"Validation failed",
                errors:result.error.issues.map((issue)=>({
                    field:issue.path.join('.'),
                    message:issue.message
                }))
            },{
                status:400
            })
        }
        const {name,email,password} = result.data;

        const existingUser = await prisma.user.findUnique({
            where:{email},
            select:{id:true}
        });

            if (existingUser) {
      return NextResponse.json(
        { message: "Email is already registered" },
        { status: 409 }
      );
    };
    const hashedPassword = await bcrypt.hash(password,12);

    const user = await prisma.user.create({
        data:{
            name,
            email,
            password:hashedPassword
        },select:{
            id:true,
            name:true,
            email:true,
            createdAt:true,
        }
    })

    return NextResponse.json({
        message:"User registered successfully",
        user,
    },{
        status:201
    })

    }catch(error){  
        if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { message: "Email is already registered" },
        { status: 409 }
      );
    }

    console.error("Registration error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );

    }
}