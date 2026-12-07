import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";

export  const ReserveController:FastifyPluginAsyncZod = async app =>{
    app.addHook("onRequest", async (request,reply)=> {
        try{
            await request.jwtVerify()
        }
        catch( error ) {
            return reply.status(401).send({ error })
        }

    })

    app.post("/user/reserve",{
        schema:{
                body: z.object({
                    userid: z.number(),
                    roomid: z.number(),
                    data:   z.date()
                }),
                response: {
                    201: z.object({
                        id:     z.number(),
                        userid: z.number(),
                        roomid: z.number(),
                        data:   z.date(),
                    }),
                    500: z.object({
                        error: z.string()
                    }),
                    400: z.object({
                        error: z.string()
                    })
                }
        }
    },async(request,reply)=>{
        const {userid , roomid , data } = request.body
        if(!data) return(reply.status(400).send({error : "preencha a data da reserva"}))

            try{
                const newres = await prisma.reservation.create({
                    data: {
                        userid,
                        roomid,
                        data
                    }
                })
                return reply.status(201).send(newres)
            }
            catch{
                return reply.status(500).send({error :  "erro a criar a reserva"})
            }
    });
    

    app.get("/user/reserve" ,{
        schema:{
            response:{
                200: z.array(z.object({
                    id:     z.number(),
                    userid: z.number(),
                    roomid: z.number(),
                    data:   z.date()
                })),
                500: z.object({
                    error: z.string()
                })
            }
        }
    }, async(_,reply)=>{
        try{
            const reserve = await prisma.reservation.findMany({
        
            });
            return reply.send(reserve)
        }
        catch{
            return reply.status(500).send({error : "erro a ver as reservas"})
        }

    })

    app.put("/user/reserve/:id",{
        schema:{
            params: z.object({
                id:     z.string()
            }),
            body: z.object({
                userid:  z.number(),
                roomid:  z.number(),
                data:    z.date()
            }),
            response:{
                200: z.object({
                    id:     z.number(),
                    userid: z.number(),
                    roomid: z.number(),
                    data:   z.date()
                }),
                500: z.object({
                    error: z.string()
                }),
                400: z.object({
                        error: z.string()
                    })
            }
        }
    },async (request,reply)=>{
        const {id} = request.params
        const {userid , roomid , data } = request.body

        const resid = parseInt(id)
        if(!data) return(reply.status(400).send({error : "preencha a data da reserva"}))
        try{
            const updateres = await prisma.reservation.update({
                where: {id: resid},
                data:{userid,roomid,data}
            })
            return reply.status(200).send(updateres)
        }
        catch{
            return reply.status(500).send({error: "erro ao atualizar a reserva"})
        }
    })

    app.delete("/user/reserve/:id",{
        schema:{
            params: z.object({
                id:     z.string()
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
    },async(request,reply)=>{
        const {id} = request.params

        const resid = parseInt(id)
        try{
            await prisma.reservation.delete({
                where: {id:resid}
            })
            return reply.status(200).send({ message: "reserva apagada com sucesso"})
        }
        catch{
            return reply.status(500).send({error: "erro ao atualizar a reserva"})
        }
    })
}





