export async function rpc(name, args) {
    const token = sessionStorage.getItem("cybrixToken");
    try {
        const response = await fetch("/api/rpc/" + name, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(token ? { Authorization: "Bearer " + token } : {}),
            },
            body: JSON.stringify(args),
        });
        const data = JSON.parse(await response.text(), (key, value) => key === "dateObject" && typeof value === "string"
            ? new Date(value)
            : value);
        if (data.token) {
            sessionStorage.setItem("cybrixToken", data.token);
            sessionStorage.setItem("cybrixRole", data.role);
        }
        if (!response.ok)
            throw new Error(data.message || "Request failed");
        return data.result;
    }
    catch (e) {
        console.error(name, e);
        if (name.includes(".verify"))
            return {
                success: false,
                message: e instanceof Error ? e.message : "Request failed",
            };
        throw e;
    }
}
