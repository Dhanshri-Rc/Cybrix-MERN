import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
export const db = {};
export type DocumentData = any;
export type QueryDocumentSnapshot<T = any> = any;
export const collection = (_: any, name: string) => ({
  name,
  filters: [],
  sort: undefined,
  max: undefined,
});
export const doc = (_: any, name: string, id: string) => ({ name, id });
export const where = (key: string, op: string, value: any) => ({
  kind: "where",
  key,
  op,
  value,
});
export const orderBy = (key: string, dir = "asc") => ({
  kind: "sort",
  key,
  dir,
});
export const limit = (max: number) => ({ kind: "limit", max });
export function query(ref: any, ...clauses: any[]) {
  return { ...ref, clauses };
}
export const serverTimestamp = () => new Date();
export const Timestamp = {
  now: () => new Date(),
  fromDate: (date: Date) => date,
};
const col = (name: string) => mongoose.connection.collection(name);
function hydrate(x: any): any {
  if (x instanceof Date) return Object.assign(x, { toDate: () => new Date(x) });
  if (Array.isArray(x)) return x.map(hydrate);
  if (x && typeof x === "object") {
    return Object.fromEntries(
      Object.entries(x).map(([k, v]) => [k, hydrate(v)]),
    );
  }
  return x;
}
function snap(row: any) {
  return {
    id: row ? String(row._id) : undefined,
    exists: () => !!row,
    data: () => {
      if (!row) return undefined;
      const { _id, ...data } = row;
      return hydrate(data);
    },
  };
}
export async function getDocs(ref: any) {
  const filter: any = {};
  let sort: any = {},
    max = 0;
  for (const c of ref.clauses || []) {
    if (c.kind === "where") {
      if (c.op !== "==") throw new Error("Unsupported filter");
      filter[c.key] = c.value;
    }
    if (c.kind === "sort") sort[c.key] = c.dir === "desc" ? -1 : 1;
    if (c.kind === "limit") max = c.max;
  }
  let cursor = col(ref.name).find(filter).sort(sort);
  if (max) cursor = cursor.limit(max);
  const docs = (await cursor.toArray()).map(snap);
  return {
    docs,
    empty: !docs.length,
    size: docs.length,
    forEach: (fn: any) => docs.forEach(fn),
  };
}
export async function getDoc(ref: any) {
  return snap(await col(ref.name).findOne({ _id: ref.id }));
}
async function prepare(ref: any, data: any) {
  const copy = { ...data };
  if (
    ["subAdmins", "super-admins"].includes(ref.name) &&
    typeof copy.password === "string"
  )
    copy.password = await bcrypt.hash(copy.password, 12);
  return copy;
}
export async function addDoc(ref: any, data: any) {
  const id = randomUUID();
  await col(ref.name).insertOne({ _id: id, ...(await prepare(ref, data)) });
  return { id };
}
export async function setDoc(ref: any, data: any) {
  await col(ref.name).replaceOne(
    { _id: ref.id },
    { _id: ref.id, ...(await prepare(ref, data)) },
    { upsert: true },
  );
}
export async function updateDoc(ref: any, data: any) {
  const result = await col(ref.name).updateOne(
    { _id: ref.id },
    { $set: await prepare(ref, data) },
  );
  if (!result.matchedCount) throw new Error("Document not found");
}
export async function deleteDoc(ref: any) {
  await col(ref.name).deleteOne({ _id: ref.id });
}
export function writeBatch() {
  const tasks: any[] = [];
  return {
    update: (r: any, d: any) => tasks.push(() => updateDoc(r, d)),
    delete: (r: any) => tasks.push(() => deleteDoc(r)),
    commit: () => Promise.all(tasks.map((fn) => fn())),
  };
}
