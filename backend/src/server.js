import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import { registry } from "./registry.js";
const { MONGO_URI, JWT_SECRET = "", PORT = "5000" } = process.env;
if (!MONGO_URI || JWT_SECRET.length < 32 || JWT_SECRET.startsWith("replace-"))
    throw new Error("Configure MONGO_URI and a random JWT_SECRET (32+ characters) in .env");
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "15mb" }));
app.use("/api", rateLimit({ windowMs: 60000, limit: 250 }));
app.get("/sitemap.xml", async (_req, res, next) => {
    try {
        const routes = [
            "/",
            "/conference",
            "/submit-journal",
            "/privacy-policy",
            "/internship",
            "/contact-us",
            "/research-support",
            "/ipr-services",
            "/about",
            "/publications",
            "/conference/plan-conference",
            "/conference/faq",
            "/conference/past-conferences",
            "/conference/past-webinars",
            "/conference/awards",
            "/conference/upcoming-conferences",
            "/conference/scientific-gallery",
            "/conference/about-conference",
            "/conference/upcoming-webinars",
            "/conference/conference-videos",
            "/ipr-services/eb1-consultancy",
            "/ipr-services/patent",
            "/ipr-services/copyright",
            "/ipr-services/trademark",
            "/publications/journal-support",
            "/publications/conference-proceedings",
            "/publications/overview",
            "/publications/digital-library",
            "/publications/peer-review",
        ];
        const events = await mongoose.connection
            .collection("conferences")
            .find({}, { projection: { _id: 1 } })
            .toArray();
        routes.push(...events.map((event) => "/conference/" + encodeURIComponent(String(event._id))));
        res
            .type("application/xml")
            .send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            routes
                .map((route) => "<url><loc>https://www.cybrix.com" + route + "</loc></url>")
                .join("") +
            "</urlset>");
    }
    catch (error) {
        next(error);
    }
});
const publicCalls = new Set([
    "cmsService.getPageContent",
    "journalService.getJournals",
    "conferenceService.getConferences",
    "conferenceService.getConferenceById",
    "webinarService.getWebinars",
    "internshipService.getInternships",
    "submissionService.addSubmission",
    "inquiryService.addInquiry",
]);
const subCalls = new Set([
    "subAdminService.getSubAdminByEmail",
    "subAdminService.getSubAdminById",
    "submissionService.getSubmissions",
    "submissionService.updateSubmission",
    "inquiryService.getInquiries",
    "inquiryService.updateInquiryStatus",
    "inquiryService.deleteInquiry",
    "enquiryService.createEnquiry",
    "emailService.sendEmail",
]);
const logins = new Set([
    "superAdminService.verifySuperAdminCredentials",
    "subAdminService.verifySubAdminCredentials",
]);
const loginLimit = rateLimit({ windowMs: 15 * 60000, limit: 30 });
function clean(value) {
    if (Array.isArray(value))
        return value.map(clean);
    if (value && typeof value === "object" && !(value instanceof Date))
        return Object.fromEntries(Object.entries(value)
            .filter(([k]) => k !== "password")
            .map(([k, v]) => [k, clean(v)]));
    return value;
}
app.get("/api/health", (_, res) => res.json({ ok: true }));
app.post("/api/rpc/:name", async (req, res) => {
    const name = req.params.name;
    const fn = Object.prototype.hasOwnProperty.call(registry, name)
        ? registry[name]
        : undefined;
    if (!fn || !Array.isArray(req.body))
        return res.status(400).json({ message: "Invalid operation" });
    let args = req.body;
    try {
        if (logins.has(name)) {
            return loginLimit(req, res, async () => {
                try {
                    const result = await fn(...args);
                    if (!result.success)
                        return res.json({ result: clean(result) });
                    const role = name.startsWith("super") ? "super-admin" : "sub-admin";
                    const email = String(args[0]);
                    const token = jwt.sign({ role, email }, JWT_SECRET, {
                        expiresIn: "8h",
                    });
                    return res.json({ result: clean(result), role, token });
                }
                catch {
                    return res.status(500).json({ message: "Login failed" });
                }
            });
        }
        let actor = null;
        const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
        if (token) {
            try {
                actor = jwt.verify(token, JWT_SECRET);
            }
            catch { }
        }
        if (!publicCalls.has(name)) {
            if (!actor)
                return res.status(401).json({ message: "Please sign in" });
            if (actor.role === "sub-admin") {
                if (!subCalls.has(name))
                    return res.status(403).json({ message: "Access denied" });
                const row = await mongoose.connection
                    .collection("subAdmins")
                    .findOne({ email: actor.email, status: "approved" });
                if (!row)
                    return res.status(403).json({ message: "Account not approved" });
                const id = String(row._id);
                if (name === "subAdminService.getSubAdminByEmail")
                    args = [actor.email];
                if (name === "subAdminService.getSubAdminById")
                    args = [id];
                if (name === "submissionService.getSubmissions")
                    args = [{ subAdminId: id }];
                if (name === "enquiryService.createEnquiry")
                    args = [
                        {
                            ...args[0],
                            subAdminId: id,
                            subAdminName: row.name,
                            currentEmail: row.email,
                        },
                    ];
                if (name === "submissionService.updateSubmission") {
                    const stored = await mongoose.connection
                        .collection("submissions")
                        .findOne({ _id: args[0]?.id });
                    if (!stored ||
                        (stored.assignedSubAdminId && stored.assignedSubAdminId !== id))
                        return res
                            .status(403)
                            .json({ message: "Submission not assigned to you" });
                    args = [{ ...stored, id: String(stored._id) }, args[1]];
                }
            }
            else if (actor.role !== "super-admin")
                return res.status(403).json({ message: "Access denied" });
        }
        if (name === "submissionService.addSubmission" && args[0]?.resubmissionId) {
            const row = await mongoose.connection
                .collection("submissions")
                .findOne({ _id: args[0].resubmissionId });
            if (!row || row.email !== args[0].email)
                return res
                    .status(403)
                    .json({ message: "Invalid resubmission details" });
        }
        if (name === "submissionService.updateSubmission" &&
            actor?.role === "super-admin") {
            const row = await mongoose.connection
                .collection("submissions")
                .findOne({ _id: args[0]?.id });
            if (!row)
                return res.status(404).json({ message: "Submission not found" });
            args = [{ ...row, id: String(row._id) }, args[1]];
        }
        const result = await fn(...args);
        return res.json({ result: clean(result) });
    }
    catch (e) {
        console.error(name, e);
        return res.status(500).json({ message: "Request failed" });
    }
});
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../frontend/dist");
if (existsSync(dist)) {
    app.use(express.static(dist));
    app.get("*", (req, res) => res.sendFile(path.join(dist, "index.html")));
}
app.use((err, req, res, next) => res.status(err.status || 500).json({
    message: err.status === 413 ? "File too large" : "Request failed",
}));
await mongoose.connect(MONGO_URI);
app.listen(Number(PORT), () => console.log("CYBRIX API listening on " + PORT));
