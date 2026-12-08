import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { GlitchText } from '@/components/ui/glitch-text';

export default function TerminalHero() {
  const [output, setOutput] = useState<Array<{ type: 'command' | 'response'; content: string }>>([
    { type: 'response', content: 'SamuelOS v2.0.0 — Full-Stack Developer Environment' },
    { type: 'response', content: 'Type "help" for available commands.' },
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const newOutput = [...output, { type: 'command' as const, content: cmd }];

    switch (trimmedCmd) {
      case 'help':
        newOutput.push({
          type: 'response',
          content:
            'Available commands:\n' +
            '  whoami             — Who is this person?\n' +
            '  ls                 — List directory contents\n' +
            '  ls -la             — List with details\n' +
            '  cat about.txt      — Read about me\n' +
            '  cat experience.log — View work history\n' +
            '  cd projects        — Navigate to projects\n' +
            '  cd skills          — Navigate to skills\n' +
            '  contact            — Get in touch\n' +
            '  wget cv.pdf        — Download CV\n' +
            '  uname -a           — System info\n' +
            '  clear              — Clear terminal',
        });
        break;
      case 'whoami':
        newOutput.push({
          type: 'response',
          content:
            'samuel_abebayehu\n' +
            'Full-Stack Software Developer\n' +
            'Location:  Addis Ababa, Ethiopia\n' +
            'Specialty: Web Apps · Healthcare IT · Cloud Deployment\n' +
            'Stack:     React · Next.js · Spring Boot · Docker · PostgreSQL',
        });
        break;
      case 'ls':
        newOutput.push({ type: 'response', content: 'about.txt  experience.log  projects/  skills/  contact.sh  cv.pdf' });
        break;
      case 'ls -la':
        newOutput.push({
          type: 'response',
          content:
            'total 48\n' +
            'drwxr-xr-x  samuel  staff  about.txt\n' +
            'drwxr-xr-x  samuel  staff  experience.log\n' +
            'drwxr-xr-x  samuel  staff  projects/\n' +
            'drwxr-xr-x  samuel  staff  skills/\n' +
            '-rwxr-xr-x  samuel  staff  contact.sh\n' +
            '-rw-r--r--  samuel  staff  cv.pdf',
        });
        break;
      case 'cat about.txt':
        newOutput.push({
          type: 'response',
          content:
            'Full-stack developer building production-grade web apps and\n' +
            'data infrastructure. Based in Addis Ababa, Ethiopia.\n\n' +
            'Passionate about clean architecture, open-source healthcare\n' +
            'tooling, and shipping things that actually work.',
        });
        scrollToSection('about');
        break;
      case 'cat experience.log':
        newOutput.push({
          type: 'response',
          content:
            'commit a3f7d21 (HEAD -> main)\n' +
            '  [2023–Present]  Full-Stack Dev & Architect @ Yesera Technologies\n' +
            '  Stack: Next.js · Spring Boot · Keycloak · Docker · PostgreSQL\n\n' +
            'commit b1c8e94\n' +
            '  [2022–2023]  Backend Dev & ETL Engineer @ OpenMRS / Healthcare IT\n' +
            '  Stack: Java · Python · MySQL · Apache Superset\n\n' +
            'commit c4d2f58\n' +
            '  [2021–2022]  Software Developer @ Client Engagement\n' +
            '  Stack: Python · PostgreSQL · Ubuntu · Cloud',
        });
        scrollToSection('experience');
        break;
      case 'cd projects':
        newOutput.push({ type: 'response', content: 'Navigating to /var/www/html...' });
        scrollToSection('projects');
        break;
      case 'cd skills':
        newOutput.push({ type: 'response', content: 'Navigating to /etc/profile...' });
        scrollToSection('skills');
        break;
      case 'contact':
      case './contact.sh':
        newOutput.push({ type: 'response', content: 'Opening communication channels...' });
        scrollToSection('contact');
        break;
      case 'wget cv.pdf':
      case 'curl -o cv.pdf': {
        newOutput.push({
          type: 'response',
          content: 'Connecting to portfolio.local... connected.\nHTTP request sent — 200 OK\nSaving: Samuel_Abebayehu_CV.pdf [100%]',
        });
        const link = document.createElement('a');
        link.href = '/cv.pdf';
        link.download = 'Samuel_Abebayehu_CV.pdf';
        link.click();
        break;
      }
      case 'uname -a':
        newOutput.push({ type: 'response', content: 'SamuelOS 2.0.0 #1 SMP PREEMPT_DYNAMIC 2026 x86_64 GNU/Linux' });
        break;
      case 'clear':
        setOutput([]);
        return;
      default:
        if (trimmedCmd.startsWith('cd ')) {
          newOutput.push({ type: 'response', content: `bash: cd: ${trimmedCmd.replace('cd ', '')}: No such file or directory` });
        } else if (trimmedCmd !== '') {
          newOutput.push({ type: 'response', content: `bash: ${trimmedCmd}: command not found\nType "help" for available commands.` });
        }
    }
    setOutput(newOutput);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center p-4 pt-20">
      <div className="max-w-4xl w-full">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <GlitchText text="> SAMUEL_ABEBAYEHU" />
          </h1>
          <p className="text-xl text-muted-foreground animate-pulse">System Online. Awaiting Input.</p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full bg-black border-2 border-primary shadow-[0_0_20px_rgba(74,246,38,0.2)] overflow-hidden"
        >
          <div className="bg-primary/20 p-2 border-b border-primary flex justify-between items-center">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <div className="text-xs font-mono text-primary">samuel@portfolio:~</div>
            <div className="w-10" />
          </div>
          <div ref={scrollRef} className="p-4 h-[400px] overflow-y-auto font-mono text-sm md:text-base" onClick={() => inputRef.current?.focus()}>
            {output.map((line, i) => (
              <div key={i} className={`mb-2 ${line.type === 'command' ? 'text-white' : 'text-primary/80 whitespace-pre-wrap'}`}>
                {line.type === 'command' ? (
                  <span><span className="text-primary">samuel@portfolio:~$</span> {line.content}</span>
                ) : line.content}
              </div>
            ))}
            <div className="flex items-center">
              <span className="text-primary mr-2">samuel@portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent border-none outline-none text-white flex-grow font-mono caret-primary"
                autoFocus
              />
            </div>
          </div>
        </motion.div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={() => handleCommand('whoami')}>[ WHOAMI ]</Button>
          <Button variant="outline" onClick={() => handleCommand('ls')}>[ LIST FILES ]</Button>
          <Button variant="outline" onClick={() => handleCommand('cat experience.log')}>[ EXPERIENCE ]</Button>
          <Button variant="outline" onClick={() => handleCommand('help')}>[ HELP ]</Button>
        </div>
      </div>
    </section>
  );
}
