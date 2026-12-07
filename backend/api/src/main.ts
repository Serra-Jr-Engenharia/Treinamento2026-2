import Fastify from "fastify";
import db from "./prisma.ts";
import z from "zod";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { IdSchema, SalaSchema, UserSchema, withFallback } from "./common.ts";
import { hashPass, verify } from "./pass.ts";
import fastifyJwt from "@fastify/jwt";

const fastify = Fastify({
  logger: true,
})
  .withTypeProvider<ZodTypeProvider>()
  .setSerializerCompiler(serializerCompiler)
  .setValidatorCompiler(validatorCompiler);

fastify.register(fastifyJwt, {
  secret: process.env["JWT_KEY"]!,
  sign: { expiresIn: "1h" },
});
fastify.addHook("preHandler", async (req, reply) => {
  if (req.url.startsWith("/room") || req.url.startsWith("/reservation")) {
    try {
      await req.jwtVerify();
    } catch (_) {
      reply.code(401).send({ message: "Não autorizado" });
    }
  }
});

// Lógica para usuários

fastify.post(
  "/user",
  {
    schema: {
      body: UserSchema,
      response: {
        201: z.object({ message: z.literal("OK"), id: z.string() }),
      },
    },
  },
  async ({ body: { nome, email, senha } }, reply) => {
    const { id } = await db.user.create({
      data: {
        nome,
        email,
        senha: await hashPass(senha),
      },
    });
    reply.status(201).send({ message: "OK", id });
  },
);

fastify.post(
  "/login",
  {
    schema: {
      body: z.object({ email: z.email(), senha: z.string() }),
      response: {
        201: z.object({ token: z.jwt() }),
        400: z.object({ message: z.string() }),
      },
    },
  },
  async ({ body: { email, senha } }, reply) => {
    const user = await db.user.findUnique({ where: { email } });
    if (user && (await verify(senha, user.senha))) {
      const token = fastify.jwt.sign({
        id: user.id,
        nome: user.nome,
        email: user.email,
      });
      reply.status(201).send({ token });
    } else {
      reply.code(400).send({
        message: "As informações de login não constam ou estão incorretas.",
      });
    }
  },
);

// Lógica para as salas

fastify.get(
  "/room",
  {
    schema: {
      response: { 200: z.array(z.intersection(SalaSchema, IdSchema)) },
    },
  },
  () => db.sala.findMany(),
);
fastify.delete(
  "/room/:id",
  {
    schema: {
      params: IdSchema,
      response: {
        200: z.object({ message: z.literal("OK") }),
        404: z.object({ message: z.literal("Sala inexistente") }),
      },
    },
  },
  async ({ params }, reply) => {
    if ((await db.sala.findUnique({ where: { id: params.id } })) !== null) {
      await db.sala.delete({
        where: { id: params.id },
      });
      reply.status(200).send({ message: "OK" });
    } else {
      reply.status(404).send({ message: "Sala inexistente" });
    }
  },
);
fastify.post(
  "/room",
  {
    schema: {
      body: SalaSchema,
      response: {
        201: z.object({ message: z.literal("OK"), id: z.string() }),
      },
    },
  },
  async ({ body }, reply) => {
    const { id } = await db.sala.create({
      data: body,
    });
    reply.status(201).send({ message: "OK", id });
  },
);

fastify.put(
  "/room/:id",
  {
    schema: {
      body: SalaSchema,
      params: IdSchema,
      response: {
        200: z.object({ message: z.literal("OK") }),
        404: z.object({ message: z.literal("Sala inexistente") }),
      },
    },
  },
  async ({ body, params }, reply) => {
    if ((await db.sala.findUnique({ where: { id: params.id } })) !== null) {
      await db.sala.update({
        where: { id: params.id },
        data: body,
      });
      reply.send({ message: "OK" });
    } else {
      reply.status(404).send({ message: "Sala inexistente" });
    }
  },
);

fastify.patch(
  "/room/:id",
  {
    schema: {
      body: z.deepPartial(SalaSchema),
      params: IdSchema,
      response: {
        200: z.object({ message: z.literal("OK") }),
        404: z.object({ message: z.literal("Sala inexistente") }),
      },
    },
  },
  async ({ body, params }, reply) => {
    const maybeSala = await db.sala.findUnique({ where: { id: params.id } });
    if (maybeSala !== null) {
      const { id: _, ...sala } = maybeSala; // só queremos excluir o id da estrutura pra fazer o withFallback
      await db.sala.update({
        where: { id: params.id },
        data: withFallback(body, sala),
      });
      reply.send({ message: "OK" });
    } else {
      reply.status(404).send({ message: "Sala inexistente" });
    }
  },
);

// lógica para as reservas

fastify.get(
  "/reservations",
  {
    schema: {
      response: {
        200: z.array(
          z.object({
            id: z.string(),
            quando: z.coerce.date(),
            salaId: z.string(),
          }),
        ),
      },
    },
  },
  async (req, reply) => {
    const user = await req.jwtDecode<{ id: string }>();
    const reservas = await db.reserva.findMany({
      where: { reservadorId: user.id },
      select: { quando: true, salaId: true, id: true },
    });
    reply.code(200).send(reservas);
  },
);

fastify.delete(
  "/reservation/:id",
  {
    schema: {
      params: IdSchema,
      response: {
        200: z.object({ message: z.literal("OK") }),
        403: z.object({
          message: z.literal("Você não é responsável por essa reserva"),
        }),
        404: z.object({ message: z.literal("Reserva inexistente") }),
      },
    },
  },
  async (req, reply) => {
    const reserva = await db.reserva.findUnique({
      where: { id: req.params.id },
    });
    if (reserva === null)
      return void reply.status(404).send({ message: "Reserva inexistente" });
    // o 'void' é pra assegurar que o retorno será undefined, e que não haja possibilidade de conflito com o sistema de retorno e resposta do fastify
    // Mas, precisamos retornar nesse ponto para que a função cesse execução.
    if ((await req.jwtDecode<{ id: string }>()).id !== reserva.reservadorId)
      return void reply
        .status(403)
        .send({ message: "Você não é responsável por essa reserva" });
    await db.reserva.delete({
      where: { id: req.params.id },
    });
    reply.status(200).send({ message: "OK" });
  },
);
fastify.post(
  "/reservation",
  {
    schema: {
      body: z.object({
        quando: z.coerce.date(),
        sala: z.string(),
      }),
      response: {
        201: z.object({ message: z.literal("OK"), id: z.string() }),
        400: z.object({
          message: z.literal("Reserva desta sala já existente neste horário"),
        }),
        404: z.object({ message: z.literal("Sala inexistente.") }),
      },
    },
  },
  async (req, reply) => {
    if ((await db.sala.findUnique({ where: { id: req.body.sala } })) === null)
      return void reply.code(404).send({ message: "Sala inexistente." });

    if (
      (await db.reserva.findUnique({
        where: { quando: req.body.quando, salaId: req.body.sala },
      })) !== null
    )
      return void reply
        .code(400)
        .send({ message: "Reserva desta sala já existente neste horário" });

    const { id } = await db.reserva.create({
      data: {
        reservadorId: (await req.jwtDecode<{ id: string }>()).id,
        salaId: req.body.sala,
        quando: req.body.quando,
      },
    });
    reply.status(201).send({ message: "OK", id });
  },
);

fastify.patch(
  "/reservation/:id",
  {
    schema: {
      body: z.object({ quando: z.coerce.date() }),
      params: IdSchema,
      response: {
        200: z.object({ message: z.literal("OK") }),
        400: z.object({
          message: z.literal("Reserva desta sala já existente neste horário"),
        }),
        403: z.object({
          message: z.literal("Você não é responsável por essa reserva"),
        }),
        404: z.object({ message: z.literal("Reserva inexistente") }),
      },
    },
  },
  async (req, reply) => {
    const maybeReserva = await db.reserva.findUnique({
      where: { id: req.params.id },
    });
    if (maybeReserva === null)
      return void reply.status(404).send({ message: "Reserva inexistente" });
    if (
      (await req.jwtDecode<{ id: string }>()).id !== maybeReserva.reservadorId
    )
      return void reply
        .status(403)
        .send({ message: "Você não é responsável por essa reserva" });
    if (
      (await db.reserva.findUnique({
        where: { quando: req.body.quando, salaId: maybeReserva.salaId },
      })) !== null
    )
      return void reply
        .status(400)
        .send({ message: "Reserva desta sala já existente neste horário" });
    await db.reserva.update({
      where: { id: req.params.id },
      data: { quando: req.body.quando },
    });
    reply.send({ message: "OK" });
  },
);

fastify.listen({ host: '0.0.0.0', port: 3000 }, (err) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
});
