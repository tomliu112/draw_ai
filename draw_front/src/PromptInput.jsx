import React, {useState} from "react";

const PromptInput = React.memo(function PromptInput({
                                                      setDiagramXml

                                                    }) {
  console.log("PromptInput render");
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("Generate a React architecture diagram: Entry, App, Router, Components (Auth, Dashboard), State (Redux), API Layer, Services, CI/CD");
  async function generate() {
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      if (!res.ok) {
        const txt = await res.text();
        alert('Server error: ' + txt);
        setLoading(false);
        return;
      }
      const xml = await res.text();
      console.log(xml)
      setDiagramXml(xml);
      setLoading(false);
    } catch (e) {
      alert('Network error: ' + e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
    <input value={prompt} onChange={(e) => setPrompt(e.target.value)} style={{ flex: 1, padding: 8 }} />
  <button onClick={generate} disabled={loading} style={{ padding: '8px 12px' }}>{loading ? 'Generating...' : 'Generate'}</button>

    </>

);
});

export default PromptInput;
