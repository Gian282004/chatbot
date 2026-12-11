
import { Request, Response } from "express";
import { chat } from "../services/chat.service.js";

interface ChatRequest {
  message: string;
}

interface ChatResponse {
  response: string;
}


export async function sendMessage(req:Request<{}, any, ChatRequest>, res:Response<ChatResponse>)
{

    try{
    const userMessage=req.body.message
    if(!userMessage || typeof userMessage !=='string')
    {
        return res.status(400).json({response:"Mensaje obligatorio"})
    }

    const answer= await chat(userMessage)
    return res.status(200).json({
        response:answer
    })

    }
    catch(error)
    {
        console.error(error)
        return res.status(500).json({
            response:'Error interno en el servidor'
        })
    }

}

