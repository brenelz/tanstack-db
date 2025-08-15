import { createServerFn } from "@tanstack/solid-start";
import { db, usersTable } from "./db";


export const getPeople = createServerFn().handler(async () => {
    const users = await db.select().from(usersTable);
    return users;
});

export const createPerson = createServerFn({ method: 'POST' }).handler(async (ctx: any) => {
    const user: typeof usersTable.$inferInsert = ctx.data;
    await db.insert(usersTable).values(user);
});