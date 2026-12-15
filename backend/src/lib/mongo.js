import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
export const db = {};
export const collection = (_, name) => ({
    name,
    filters: [],
    sort: undefined,
    max: undefined,
});
export const doc = (_, name, id) => ({ name, id });
export const where = (key, op, value) => ({
    kind: "where",
    key,
    op,
    value,
});
export const orderBy = (key, dir = "asc") => ({
    kind: "sort",
    key,
    dir,
});
export const limit = (max) => ({ kind: "limit", max });
export function query(ref, ...clauses) {
    return { ...ref, clauses };
}
export const serverTimestamp = () => new Date();
export const Timestamp = {
    now: () => new Date(),
    fromDate: (date) => date,
};
const col = (name) => mongoose.connection.collection(name);
function hydrate(x) {
    if (x instanceof Date)
        return Object.assign(x, { toDate: () => new Date(x) });
    if (Array.isArray(x))
        return x.map(hydrate);
    if (x && typeof x === "object") {
        return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, hydrate(v)]));
    }
    return x;
}
function snap(row) {
    return {
        id: row ? String(row._id) : undefined,
        exists: () => !!row,
        data: () => {
            if (!row)
                return undefined;
            const { _id, ...data } = row;
            return hydrate(data);
        },
    };
}
export async function getDocs(ref) {
    const filter = {};
    let sort = {}, max = 0;
    for (const c of ref.clauses || []) {
        if (c.kind === "where") {
            if (c.op !== "==")
                throw new Error("Unsupported filter");
            filter[c.key] = c.value;
        }
        if (c.kind === "sort")
            sort[c.key] = c.dir === "desc" ? -1 : 1;
        if (c.kind === "limit")
            max = c.max;
    }
    let cursor = col(ref.name).find(filter).sort(sort);
    if (max)
        cursor = cursor.limit(max);
    const docs = (await cursor.toArray()).map(snap);
    return {
        docs,
        empty: !docs.length,
        size: docs.length,
        forEach: (fn) => docs.forEach(fn),
    };
}
export async function getDoc(ref) {
    return snap(await col(ref.name).findOne({ _id: ref.id }));
}
async function prepare(ref, data) {
    const copy = { ...data };
    if (["subAdmins", "super-admins"].includes(ref.name) &&
        typeof copy.password === "string")
        copy.password = await bcrypt.hash(copy.password, 12);
    return copy;
}
export async function addDoc(ref, data) {
    const id = randomUUID();
    await col(ref.name).insertOne({ _id: id, ...(await prepare(ref, data)) });
    return { id };
}
export async function setDoc(ref, data) {
    await col(ref.name).replaceOne({ _id: ref.id }, { _id: ref.id, ...(await prepare(ref, data)) }, { upsert: true });
}
export async function updateDoc(ref, data) {
    const result = await col(ref.name).updateOne({ _id: ref.id }, { $set: await prepare(ref, data) });
    if (!result.matchedCount)
        throw new Error("Document not found");
}
export async function deleteDoc(ref) {
    await col(ref.name).deleteOne({ _id: ref.id });
}
export function writeBatch() {
    const tasks = [];
    return {
        update: (r, d) => tasks.push(() => updateDoc(r, d)),
        delete: (r) => tasks.push(() => deleteDoc(r)),
        commit: () => Promise.all(tasks.map((fn) => fn())),
    };
}
