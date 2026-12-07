import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { hashpassword } from "../utils/hash";

export  const UserController:FastifyPluginAsyncZod = async app =>{

    app.post('/user',{
            schema:{
                body: z.object({
                    Nome: z.string(),
                    senha:  z.string()
                }),
            
            response: {
                201: z.object({
                    id:      z.number(),
                    Nome:    z.string(),
                    senha:   z.string(),
                }),
                500: z.object({
                    error: z.string(),
                }),
                400: z.object({
                    error: z.string()
                })
            }
            }
        }, async (request, reply) => {
            const { Nome, senha } = request.body
    
            if (!Nome || !senha ) {
                return reply.status(400).send({ error: 'preencha todos os campos' });
            }
            
            const existUser = await prisma.user.findUnique({
                where: { Nome },
            })
            
            if(existUser){
                return reply.status(400).send({error: 'Usuario ja existe'})
            }

            const hashedpassword = await hashpassword(senha)

            try {
                const newUser = await prisma.user.create({
                    data: { 
                        Nome, 
                        senha: hashedpassword,
                    }
                });
                return reply.status(201).send(newUser);
            } catch {
                return reply.status(500).send({ error: 'erro ao criar o Usuario' });
            }
        });
    app.get('/user',async (_, reply)=>{
        try{
            const  users = await prisma.user.findMany()
            reply.status(200).send(users)
        }
        catch{
            reply.status(500).send({error: "erro ao mostrar os usuarios"})
        }
    })
    app.delete('/user/:id',{
        schema:{
                params: z.object({
                    id: z.string()
                }),
                response:{
                    200: z.object({
                        message: z.string()
                    }),
                    500: z.object({
                        error: z.string()
                    })
                }
            }
        }, async(request,reply)=>{
        const {id} = request.params

        const userid = parseInt(id)
        
        try{
            await prisma.user.delete({
                    where: { id: userid }
                })
            reply.status(200).send({message: 'usuario deletado'})
        }
        catch
        {
            reply.status(500).send({error: 'erro ao deletar o usuario '})
        }
    })
}