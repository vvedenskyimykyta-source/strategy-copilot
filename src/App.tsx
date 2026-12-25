import { useRef, useState } from 'react';
import { BUBBLE, Footer, Logo } from './brand/Brand';
import { BIKES, NONE, TESTS, USUAL, check, prompt, split, type Answers, type Verdict } from './check';

const REPO = 'https://github.com/vvedenskyimykyta-source/strategy-copilot';
const PREVIEW = import.meta.env.MODE === 'preview';
const COUNT = ['Nothing holds yet', '1 of 5 holds', '2 of 5 hold', '3 of 5 hold', '4 of 5 hold', 'All 5 hold'];
const AFTER = [
  'Do not worry, most companies never check. Start with the last question, it moves everything else.',
  'Start with the last question, “who will not buy”. When somebody has to leave, the rest becomes easier to say.',
  'Something is there. Fix the first one that does not hold, the others often follow.',
  'More than half. What does not hold is probably what you already avoid in meetings.',
  '1 more, and you can show it to a person who does not know you.',
  'It sounds like a strategy. Now somebody has to check if people want it, and this page can not do that.',
];

function Reply({ v }: { v: Verdict }) {
  return <p className={`reply ${v.state}`} aria-live="polite">{v.say}</p>;
}

function Ask({ q, hint, v, children }: { q: string; hint: string; v: Verdict; children: React.ReactNode }) {
  return (
    <li className="ask">
      <div><h3>{q}</h3><p>{hint}</p></div>
      <div>{children}<Reply v={v} /></div>
    </li>
  );
}

function Copy({ text, label, className = 'btn' }: { text: string; label: string; className?: string }) {
  const [said, setSaid] = useState('');
  const box = useRef<HTMLTextAreaElement>(null);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setSaid('Copied'); }
    catch { setSaid('Your browser did not let me copy. Select the text and copy it by hand.'); requestAnimationFrame(() => box.current?.select()); }
  };
  return (
    <>
      <button className={className} onClick={copy}>{said === 'Copied' ? 'Copied' : label}</button>
      <span className="sr" role="status">{said}</span>
      {said && said !== 'Copied' && <div className="byhand"><p>{said}</p><textarea ref={box} readOnly rows={5} value={text} aria-label="Text to copy" /></div>}
    </>
  );
}

export function App() {
  const [a, setA] = useState<Answers>({ ...NONE, line: USUAL.line });
  const v = check(a);
  const pieces = split(a.line);
  const out = pieces.filter((p) => p.empty).reduce((n, p) => n + p.text.split(/\s+/).length, 0);
  const hold = v.filter((x) => x.state === 'yes').length;
  const answered = v.filter((x) => x.state !== 'empty').length;

  // Answers of an example must not stay under somebody's own line.
  const setLine = (line: string) => setA((o) => (o.how === USUAL.how || o.how === BIKES.how ? { ...NONE, line } : { ...o, line }));
  const set = (key: keyof Answers) => (e: React.ChangeEvent<HTMLTextAreaElement>) => setA({ ...a, [key]: e.target.value });

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <nav className="nav"><Logo /><div><a href="#skill">What the skill does</a><a className="btn y sm hide-s" href="#install">Get the skill</a></div></nav>
          <h1>Is it a strategy, or a line of nice words?</h1>
          <p className="lead">Write what makes your company different. I cross out the words any competitor can say too, then I ask 4 questions that are not very polite.</p>
          <div className="say">
            <label className="sr" htmlFor="line">What makes your company different</label>
            <textarea id="line" rows={3} maxLength={400} value={a.line} placeholder="We are the only…" onChange={(e) => setLine(e.target.value)} onFocus={(e) => a.line === USUAL.line && e.target.select()} />
          </div>
          <div className="row eg">
            <span>Or look at</span>
            <button className="btn sm ghost" aria-pressed={a === USUAL} onClick={() => setA(USUAL)}>a usual one</button>
            <button className="btn sm ghost" aria-pressed={a === BIKES} onClick={() => setA(BIKES)}>a bike shop I made up</button>
          </div>
        </div>
      </header>

      <section className="cut">
        <div className="wrap">
          <p className="line" aria-label={a.line}>{pieces.length ? pieces.map((p, i) => (p.empty ? <s key={i}>{p.text}</s> : <span key={i}>{p.text}</span>)) : <span className="blank">Your line will be here</span>}</p>
          <div className="after">
            <b className="big">{out}</b>
            <p>{out === 1 ? 'word says' : 'words say'} nothing</p>
            <Reply v={v[0]} />
          </div>
        </div>
      </section>

      <section className="asks">
        <div className="wrap">
          <h2>4 questions, not very polite</h2>
          <ul>
            <Ask q="What is the opposite?" hint="Write your line backwards. Would a normal company choose that?" v={v[1]}>
              <label className="sr" htmlFor="opp">The opposite of your line</label>
              <textarea id="opp" rows={2} value={a.opposite} placeholder="We are the ones who…" onChange={set('opposite')} />
              <div className="row pick" role="group" aria-label="Would a normal company choose the opposite?">
                <button className="btn sm w" aria-pressed={a.choice === 'yes'} onClick={() => setA({ ...a, choice: 'yes' })}>Yes, some do</button>
                <button className="btn sm w" aria-pressed={a.choice === 'no'} onClick={() => setA({ ...a, choice: 'no' })}>No, nobody would</button>
              </div>
            </Ask>
            <Ask q="How?" hint="Name a thing you do. Not a hope and not a value from the wall in the office." v={v[2]}>
              <label className="sr" htmlFor="how">How you do it</label>
              <textarea id="how" rows={2} value={a.how} placeholder="We keep, we refuse, we do it in 40 minutes…" onChange={set('how')} />
            </Ask>
            <Ask q="What will a stranger see change in 6 months?" hint="A person from the street, who does not read your slides." v={v[3]}>
              <label className="sr" htmlFor="chg">What will change</label>
              <textarea id="chg" rows={2} value={a.change} placeholder="We stop selling…" onChange={set('change')} />
            </Ask>
            <Ask q="Who will not buy from you because of it?" hint="A strategy costs you somebody. If it is free, it is a wish." v={v[4]}>
              <label className="sr" htmlFor="loss">Who will not buy</label>
              <textarea id="loss" rows={2} value={a.loss} placeholder="People who want…" onChange={set('loss')} />
            </Ask>
          </ul>
        </div>
      </section>

      <section className="verdict">
        <div className="wrap">
          <div>
            <h2>{COUNT[hold]}</h2>
            <p className="lead">{answered < 5 ? `${5 - answered} ${5 - answered === 1 ? 'question is' : 'questions are'} still without an answer. You can go on with Claude from here too.` : AFTER[hold]}</p>
            <div className="row">
              <Copy text={prompt(a)} label="Copy it all for Claude" className="btn y" />
              <a className="btn w" href="#install">Get the skill</a>
            </div>
            <p className="small">The page only looks at words. Nothing you write leaves your browser.</p>
          </div>
          <ul className="marks">
            {TESTS.map((t, i) => (
              <li key={t.key} className={v[i].state}>
                <svg viewBox="0 0 150 150" aria-hidden="true"><path d={BUBBLE} />{v[i].state === 'yes' && <path className="ok" d="M45 68 66 90 108 44" />}{v[i].state === 'no' && <path className="ok" d="M52 46 97 91M97 46 52 91" />}</svg>
                <span>{t.name}<span className="sr">{{ yes: ', holds', no: ', does not hold', empty: ', no answer yet' }[v[i].state]}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="skill" id="skill">
        <div className="wrap">
          <h2>The page looks at words. The skill does the work.</h2>
          <p className="lead">Strategy Copilot is a skill for Claude, a folder of instructions it reads before it talks to you. It researches the market itself, asks you only what it can not find, and argues.</p>
          <div className="two">
            <div className="card"><h3>You did not launch yet</h3><p>No customers, so there is nothing to study at home. It looks at what everybody promises, what people buy instead, and what they complain about in reviews. Every big guess gets a cheap test and a reason to stop.</p></div>
            <div className="card"><h3>You already have customers</h3><p>Then the strategy is often there, only nobody wrote it down. It checks your current one, looks for what people already come to you for, and says what to stop, start and keep.</p></div>
          </div>
          <h3 className="gate">It does not go further until</h3>
          <ol className="gates">
            <li><b>there is evidence</b>What competitors promise and what customers say, with links. A guess is marked as a guess.</li>
            <li><b>you agree on the problem</b>1 paragraph about what is really going on. If you do not, it asks what it missed.</li>
            <li><b>the option holds</b>The same questions you saw here, and 14 more.</li>
            <li><b>a stranger understands it</b>It reads the page as a person who does not know you, and fixes every “what does that mean?”.</li>
          </ol>
        </div>
      </section>

      <section className="paper">
        <div className="wrap">
          <div>
            <h2>What you have at the end</h2>
            <p className="lead">1 page. If it needs 40 slides, it is not ready.</p>
            <p>The plan for the first months comes with it, on another page.</p>
            <p className="small">This bike shop does not exist. I made it up, the numbers too.</p>
          </div>
          <article>
            <h3>The bike shop, strategy</h3>
            <h4>Background</h4>
            <p>We are a small bike shop next to a train station. There are 6 more shops in town. All of them sell new bikes and repair the old ones on the side.</p>
            <h4>The argument</h4>
            <p>Repairs wait, because a new bike brings more money today. So a person who rides to work leaves the bike on Monday and gets it back on Friday, and for 4 days they take the bus. Other shops compete on whose new bikes are better. Nobody competes for the 4 days. We are next to the station, half of our repairs are the same 8 small things, and we can do them while the person is still here.</p>
            <h4>In 1 sentence</h4>
            <p className="one">We are the only bike shop in town that repairs your bike while you drink a coffee, for people who ride to work.</p>
            <h4>What we give up</h4>
            <p>New bikes. The window is empty, and the person with a €6,000 racing bike goes to the shop next door. We give them the address.</p>
            <h4>How we deliver it</h4>
            <ul>
              <li>8 repairs on the menu, all the parts for them on the shelf. 40 minutes or you do not pay.</li>
              <li>Open from 7 in the morning, when people go to the train.</li>
              <li>A clock above the door shows how long you will wait now.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="install" id="install">
        <div className="wrap">
          <h2>Get the skill</h2>
          <p className="lead">Free and open source. You need Claude, the skill works inside it.</p>
          <div className="two">
            <div className="card">
              <h3>In the Claude app</h3>
              <ol className="steps">
                <li>In Settings, Capabilities, turn on code execution and file creation.</li>
                <li>Open Plugins in the sidebar, press Add, then Add marketplace. In the older menu it is Customize, Plugins.</li>
                <li>Paste <b>vvedenskyimykyta-source/strategy-copilot</b> and add the plugin. New versions come from there too.</li>
              </ol>
              <Copy text="vvedenskyimykyta-source/strategy-copilot" label="Copy the name" />
              {!PREVIEW && <p className="note">Or <a href="./strategy-copilot.zip" download>download the file</a>, do not unpack it, and choose Upload plugin in the same menu.</p>}
            </div>
            <div className="card">
              <h3>In Claude Code</h3>
              <p>2 commands in the terminal.</p>
              <pre tabIndex={0}><code>{INSTALL.split('\n').map((l) => <span key={l}>{l}</span>)}</code></pre>
              <Copy text={INSTALL} label="Copy both" />
            </div>
          </div>
          <p className="first">Then write to it as to a person. <q>We make a payroll app for restaurants, 30 paying customers, stuck since spring. Look at our strategy.</q></p>
          <p className="note">Treat the first answer as a draft. It marks what it read on a page and what it guessed. Open the links before you bet money on it.</p>
        </div>
      </section>

      <section className="books">
        <div className="wrap">
          <h2>I did not invent the method</h2>
          <div>
            <p>The base is <i>No Bullsh*t Strategy</i> by Alex M H Smith, where strategy is the value only you bring. Most of the questions on this page come from there. Richard Rumelt helps to name the problem, April Dunford to explain the product, Rob Fitzpatrick to ask customers without fooling yourself.</p>
            <p>8 more books and methods are in <a href={`${REPO}/blob/main/plugin/skills/strategy-copilot/SOURCES.md`}>the list of sources</a>, with what I took from each. The skill retells the ideas in its own words. The authors have nothing to do with it, and their books are better than any skill.</p>
          </div>
        </div>
      </section>

      <Footer repo="strategy-copilot">I am Nick, I do marketing for young tech companies. I made this skill for my own work, together with Claude.</Footer>
    </>
  );
}

const INSTALL = 'claude plugin marketplace add vvedenskyimykyta-source/strategy-copilot\nclaude plugin install strategy-copilot@nick-vvedenskyi';
