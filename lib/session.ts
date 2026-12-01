import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const SESSION_COOKIE_NAME = "session";
const SESSION_DURATION = 7*24*60*60*1000;


function generateSessionToken(){
    return randomBytes(32).toString("hex");
}

function hashSessionToken(token:string){
    return createHash("sha256").update(token).digest("hex")
}

export async function createSession(userId:string){
    const token = generateSessionToken();

    const tokenHash = hashSessionToken(token);

    const expiresAt = new Date(Date.now()+ SESSION_DURATION);

    await prisma.session.create({
        data:{
            userId,
            tokenHash,
            expiresAt
        }
    });

    const cookieStore = await cookies();

    cookieStore.set(SESSION_COOKIE_NAME,token,{
        httpOnly:true,
        secure : process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires:expiresAt
    })

    return { expiresAt };
};


export async function verifySession(){
    const cookieStore = await cookies();

    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if(!token) return null;

    const tokenHash = hashSessionToken(token);

    const session = await prisma.session.findUnique({
        where:{
            tokenHash
        },
        select:{
            id:true,
            expiresAt:true,
            user:{
                select:{
                    id:true,
                    name:true,
                    email:true,
                    role:true
                }
            }
        }
    });
    if(!session) return null;

    if(session.expiresAt <= new Date()){
        await prisma.session.delete({
            where:{
                id:session.id
            }
        });
        return null
    }

    return {
        user:session.user,
        session:{
            id:session.id,
            expiresAt:session.expiresAt,
        }
    }
}

export async function deleteSession(){
    const cookieStore = await cookies();

    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if(token){
        const tokenHash = hashSessionToken(token);

        await prisma.session.deleteMany({
            where:{tokenHash}
        })
    }
    cookieStore.delete(SESSION_COOKIE_NAME);
}

