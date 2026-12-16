import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Props {
    recipient: string
    style?: React.CSSProperties
}

/**
 * Opens the visitor's email app with the entered message. The visitor sends it
 * from their own email client; the site does not submit or store the form data.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaMailtoForm({ recipient, style }: Props) {
    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = event.currentTarget
        if (!form.reportValidity()) return
        const data = new FormData(form)
        const name = String(data.get("name") || "")
        const email = String(data.get("email") || "")
        const project = String(data.get("project") || "")
        const subject = "A kitchen project for MosaCusina"
        const body = [
            "Hello MosaCusina,",
            "",
            "I'd like to talk about my kitchen project.",
            "",
            "Name: " + name,
            "Email: " + email,
            project ? "Project: " + project : "",
        ].filter(Boolean).join("\n")
        window.location.href = "mailto:" + encodeURIComponent(recipient) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
    }

    const fieldStyle: React.CSSProperties = {
        boxSizing: "border-box",
        width: "100%",
        minHeight: 48,
        border: "1px solid #D8D9D1",
        borderRadius: 4,
        background: "#F0EEEA",
        color: "#4A382A",
        padding: "13px 14px",
        font: "400 14px Inter, sans-serif",
        outlineColor: "#4A382A",
    }
    const labelStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        gap: 8,
        color: "#4A382A",
        font: "600 10px Inter, sans-serif",
        letterSpacing: "0.09em",
        textTransform: "uppercase",
    }

    return (
        <form onSubmit={submit} style={{
            boxSizing: "border-box",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            padding: 28,
            background: "#F0EEEA",
            border: "1px solid #E3E1D9",
            borderRadius: 7,
            color: "#4A382A",
            fontFamily: "Inter, sans-serif",
            ...style,
        }}>
            <label style={labelStyle}>
                Your name
                <input name="name" type="text" autoComplete="name" placeholder="Name" required style={fieldStyle} />
            </label>
            <label style={labelStyle}>
                Email address
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required style={fieldStyle} />
            </label>
            <label style={labelStyle}>
                Tell us about your project
                <textarea name="project" placeholder="A little about your space and what you have in mind…" rows={4} style={{ ...fieldStyle, resize: "vertical", minHeight: 112 }} />
            </label>
            <button type="submit" style={{
                alignSelf: "flex-start",
                minHeight: 54,
                border: 0,
                borderRadius: 4,
                background: "#D3C9B1",
                color: "#4A382A",
                padding: "0 22px",
                cursor: "pointer",
                font: "600 12px Inter, sans-serif",
                letterSpacing: "0.02em",
            }}>
                Prepare your message&nbsp; ↗
            </button>
            <p style={{ margin: 0, color: "#6D6257", font: "400 11px/1.5 Inter, sans-serif" }}>
                This opens your email app. Your message is sent only when you press Send.
            </p>
        </form>
    )
}

addPropertyControls(MosaMailtoForm, {
    recipient: { type: ControlType.String, title: "Email", defaultValue: "hello@mosacusina.com" },
})
