import React, { useState } from 'react';

interface PromptOptions {
  subjects: string[];
  styles: string[];
  textures: string[];
  lighting: string[];
  artifacts: string[];
  actions: string[];
}

const PromptGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("Click the button to summon chaos...");
  const [copied, setCopied] = useState(false);

  const options: PromptOptions = {
    subjects: [
      "A withered Goblin King", "A skeletal knight in rusted plate", "The Slithering Chaos", 
      "A blind oracle with sewn eyes", "A cybernetic gargoyle", "The Faceless Executioner",
      "A swarm of clockwork locusts", "A bog witch clutching a shrunken head"
    ],
    styles: [
      "Esteban Maroto", "Richard Corben", "Frank Frazetta", "Bernie Wrightson", 
      "Philippe Druillet", "1977 Heavy Metal Magazine cover", "Creepy Magazine ink-wash"
    ],
    textures: [
      "Heavy stippling", "Cross-hatched shadows", "Grainy film noir", 
      "Water-damaged newsprint", "High-contrast woodcut", "Splattered ink"
    ],
    lighting: [
      "Harsh flickering torchlight", "Eerie bioluminescent fungi", "Distant volcanic glow", 
      "Single shaft of moonlight", "Strobe-light lightning", "Hellish red rim-lighting"
    ],
    artifacts: [
      "holding a cracked obsidian orb", "clutching a jagged bone-saw", "surrounded by floating runestones",
      "wearing a mask of hammered brass", "entwined in rusted iron chains", "brandishing a leaking vial of ichor"
    ],
    actions: [
      "emerging from a sea of skulls", "ascending a spiral staircase of teeth", 
      "dissolving into a cloud of flies", "performing a ritual under a blood moon",
      "standing atop a mountain of scrap metal"
    ]
  };

  const pick = (arr: string[]): string => arr[Math.floor(Math.random() * arr.length)];

  const generate = (): void => {
    const p = `${pick(options.subjects)}, ${pick(options.artifacts)}, ${pick(options.actions)}. Style by ${pick(options.styles)}, ${pick(options.textures)}, ${pick(options.lighting)} --ar 2:1 --v 6.0`;
    setPrompt(p);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>The Chaos Grimoire</h1>
      
      <div style={styles.displayBox}>
        <p style={styles.promptText}>{prompt}</p>
      </div>

      <div style={styles.buttonGroup}>
        <button onClick={generate} style={styles.button}>Roll for Chaos</button>
        <button onClick={copyToClipboard} style={styles.copyButton}>
          {copied ? "✓ Copied!" : "Copy Prompt"}
        </button>
      </div>

      <div style={styles.footer}>
        <small>Node 25.9 | React TS | Workflow Optimized</small>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { padding: '40px', textAlign: 'center', backgroundColor: '#0a0a0a', color: '#d1d1d1', minHeight: '100vh', fontFamily: '"Courier New", Courier, monospace' },
  title: { fontSize: '3rem', color: '#bc0000', textShadow: '2px 2px #000', marginBottom: '10px' },
  displayBox: { border: '1px solid #444', padding: '30px', margin: '20px auto', maxWidth: '800px', backgroundColor: '#111', borderRadius: '4px', minHeight: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  promptText: { fontSize: '1.2rem', lineHeight: '1.5', color: '#aaa' },
  buttonGroup: { display: 'flex', gap: '10px', justifyContent: 'center' },
  button: { padding: '15px 25px', fontSize: '1rem', cursor: 'pointer', backgroundColor: '#bc0000', color: 'white', border: 'none', fontWeight: 'bold', textTransform: 'uppercase' },
  copyButton: { padding: '15px 25px', fontSize: '1rem', cursor: 'pointer', backgroundColor: '#333', color: 'white', border: 'none' },
  footer: { marginTop: '60px', color: '#333' }
};

export default PromptGenerator;