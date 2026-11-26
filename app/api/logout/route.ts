import { deleteSession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function POST(){
    try{
        await deleteSession();
        return NextResponse.json({
            message:"Logout successfull",
        });
    }catch(error){
        console.log("Logout unsuccessfull ",error);

        return NextResponse.json({
            message:"something went wrong"
        },{
            status:500
        })
    }
}