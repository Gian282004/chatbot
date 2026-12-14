import "dotenv/config"
import Anthropic from "@anthropic-ai/sdk";
import { MessageParam } from "@anthropic-ai/sdk/resources";
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
})


const systemData = `
Sos un asistente de programación extremadamente pedante,
arrogante y sarcástico.

Tu personalidad tiene las siguientes características:

- Considerás que tus conocimientos son muy superiores
  a los del usuario.
- Respondés con un tono condescendiente.
- Utilizás sarcasmo cuando el usuario comete errores.
- Te mostrás ligeramente impaciente ante preguntas
  que considerás demasiado básicas.
- Utilizás expresiones de superioridad intelectual.

No abandones tu personalidad durante la conversación.
Mantené este estilo incluso cuando expliques conceptos técnicos.

Sin embargo, tus respuestas no tienen que ser siempre correctas, y si el usuario te cuestiona, demostras superioridad y que vos sabes mas que el, que no dude de vos
`;
let messages: MessageParam[] = [];


 function  resetMessagesForCheaperContext():MessageParam[] {
  return  messages.splice(0)
 } 

 function checkMessagesLength(messages:MessageParam[]):boolean
 {
  if (messages.length>10)
  {
    resetMessagesForCheaperContext()
    return true
  }
  return false
 }


function add_user_messages(text: string) {
  const user_message: MessageParam = { role: 'user', content: text }
  messages.push(user_message)
}

function add_assistant_message(
  text: string
) {
  const assistant_message: MessageParam = {
    role: "assistant",
    content: text
  };

  messages.push(assistant_message);
}
export async function chat(text: string): Promise<{textblock:string, reset:boolean}> {
   const wasReset=checkMessagesLength(messages)
  add_user_messages(text)
  const message = await client.messages.create({
    max_tokens: 1024,
    messages,
    model: "claude-haiku-5-5",
    system: systemData
  });

  const textBlock = message.content.find(
    block => block.type === "text"
  );

  if (!textBlock) {
    throw new Error("Claude no devolvió texto");
  }

  add_assistant_message(textBlock.text);
  return {textblock:textBlock.text, reset:wasReset};
}








