import { useState } from "react";
import axios from "axios";

export default function App() {
  const [email, setEmail] = useState("");
  const [tone, setTone] = useState("formal");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const generateReply = async () => {
  if (!email) {
    alert("Please enter email");
    return;
  }

  try {
    setLoading(true);

    const res = await axios.post("http://127.0.0.1:5000/generate", {
      email,
      tone,
    });

    setReply(res.data.reply);
  } catch (err) {
    alert("Error connecting to server");
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>AI Email Responder</h1>

        <label style={styles.label}>Received Email</label>
        <textarea
          style={styles.textarea}
          placeholder="Paste the email you received..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label style={styles.label}>Select Tone</label>
        <select
          style={styles.select}
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <option value="formal">Formal</option>
          <option value="casual">Casual</option>
          <option value="friendly">Friendly</option>
          <option value="professional">Professional</option>
        </select>

        <button style={styles.button} onClick={generateReply}>
          {loading ? "Generating..." : "Generate Reply"}
        </button>

        <label style={styles.label}>AI Generated Reply</label>
        <textarea
          style={styles.textarea}
          value={reply}
          placeholder="AI reply will appear here..."
          readOnly
        />
        <button
  style={styles.copyButton}
  onClick={() => {
    navigator.clipboard.writeText(reply);
    alert("Copied!");
  }}
>
  Copy Reply
</button>
      </div>
    </div>
  );
}

const styles = {
  copyButton: {
  marginTop: "5px",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#10b981",
  color: "white",
  cursor: "pointer",
},
  page: {
    minHeight: "100vh",
    background: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    width: "420px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: {
    textAlign: "center",
    marginBottom: "10px",
  },
  label: {
    fontWeight: "bold",
    fontSize: "14px",
  },
  textarea: {
    resize: "none",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    minHeight: "100px",
  },
  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  },
  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "white",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};