import { createServerFn } from "@tanstack/solid-start";
import { readFileSync, writeFileSync } from "fs";

type People = {
    id: number;
    name: string;
}

export const getPeople = createServerFn().handler(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const json = readFileSync(new URL('../data/people.json', import.meta.url), 'utf-8');
    return JSON.parse(json) as People[];
});

export const createPerson = createServerFn({ method: 'POST' }).handler(async (ctx: any) => {
    const json = readFileSync(new URL('../data/people.json', import.meta.url), 'utf-8');
    const people = JSON.parse(json);
    people.push(ctx.data);
    writeFileSync(new URL('../data/people.json', import.meta.url), JSON.stringify(people, null, 2));
});