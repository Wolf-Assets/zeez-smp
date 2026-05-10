import { CopyButton } from "./copy-button";
import { Sidebar } from "./sidebar";

const SERVER_ADDRESS = "junglestray.minecra.fr";
const MODPACK_URL =
  "https://boombasticzeez.s3.us-east-1.amazonaws.com/ZeeZ-SMP-1.0.0.mrpack";
const MODPACK_VERSION = "1.0.0";

const TOC = [
  { id: "whitelist", label: "Get whitelisted" },
  { id: "install", label: "Install the modpack" },
  { id: "connect", label: "Connect to the server" },
  { id: "mods", label: "What's in the modpack" },
  { id: "channels", label: "Discord channels" },
  { id: "help", label: "How you can help" },
  { id: "troubleshooting", label: "Troubleshooting" },
];

export default function Home() {
  return (
    <div className="mx-auto flex max-w-5xl gap-10 px-6 py-10 lg:py-14">
      <Sidebar sections={TOC} />
      <article className="prose-guide min-w-0 flex-1">
        <Header />
        <Whitelist />
        <Install />
        <Connect />
        <Mods />
        <Channels />
        <Help />
        <Troubleshooting />
        <Footer />
      </article>
    </div>
  );
}

function Header() {
  return (
    <header className="mb-8">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Online
        </span>
      </div>
      <h1 className="text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">
        ZeeZ SMP Player Guide
      </h1>
      <p className="mt-2 text-zinc-600">
        Everything you need to install the modpack, connect to the server, and
        get plugged into the community.
      </p>
    </header>
  );
}

function Whitelist() {
  return (
    <section id="whitelist">
      <h2>Get whitelisted</h2>
      <p>
        The server is whitelist-only — before anything else, fill out the form
        so BoomBasticZeeZ can add your Minecraft username. You can start the
        install steps below while you wait.
      </p>
      <div className="mt-4 flex flex-col items-start gap-2">
        <a
          href="https://forms.gle/769L7zndCqrqzpRz9"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold !text-white no-underline transition-colors hover:bg-emerald-700"
        >
          Open whitelist form →
        </a>
        <a
          href="https://forms.gle/769L7zndCqrqzpRz9"
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-mono text-sm text-emerald-700 underline decoration-emerald-700/40 underline-offset-2 hover:decoration-emerald-700"
        >
          forms.gle/769L7zndCqrqzpRz9
        </a>
      </div>
    </section>
  );
}

function Install() {
  return (
    <section id="install">
      <h2>Install the modpack</h2>

      <h3>1. Get the Modrinth App</h3>
      <p>
        Download and install it from{" "}
        <a
          href="https://modrinth.com/app"
          target="_blank"
          rel="noopener noreferrer"
        >
          modrinth.com/app
        </a>
        . On first launch, sign in with the Microsoft account that owns your
        Minecraft license.
      </p>

      <h3>2. Download the ZeeZ SMP modpack file</h3>
      <p>
        <a href={MODPACK_URL} className="font-semibold">
          ↓ ZeeZ SMP {MODPACK_VERSION}.mrpack
        </a>{" "}
        <span className="text-sm text-zinc-500">(~113 MB)</span>
      </p>

      <h3>3. Add it as a new instance</h3>
      <p>In the Modrinth App:</p>
      <ol>
        <li>
          Click <code>+ Add Instance</code>
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/modrinth-add-instance.png"
              alt="The + Add Instance button in the Modrinth App sidebar"
              className="block w-full"
            />
          </figure>
        </li>
        <li>
          Choose <code>Install modpack</code>
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/modrinth-install-modpack.png"
              alt="The Install modpack option in the Create instance dialog"
              className="block w-full"
            />
          </figure>
        </li>
        <li>
          Click <code>Import modpack</code>
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/modrinth-import-modpack.png"
              alt="The Import modpack button in the Choose modpack dialog"
              className="block w-full"
            />
          </figure>
        </li>
        <li>
          Pick the <code>ZeeZ-SMP-{MODPACK_VERSION}.mrpack</code> you just
          downloaded
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/modrinth-file-picker.png"
              alt="The file picker showing ZeeZ-SMP-1.0.0.mrpack selected"
              className="block w-full"
            />
          </figure>
        </li>
        <li>
          Click <code>Install anyway</code> on the &quot;Unknown file&quot;
          warning. Modrinth shows this for any modpack that wasn&apos;t
          uploaded to their site — our pack is hosted separately, so this is
          expected.
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/modrinth-install-anyway.png"
              alt="The Confirm installation dialog with Install anyway highlighted"
              className="block w-full"
            />
          </figure>
        </li>
        <li>
          Wait for the download to finish — ~400 mods, a few minutes on a
          decent connection.
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/modrinth-downloading.png"
              alt="Download progress bar showing the modpack downloading"
              className="block w-full"
            />
          </figure>
        </li>
      </ol>

      <h3>4. Give it enough memory</h3>
      <p>
        The pack needs at least <strong>5.5 GB of RAM</strong> to run
        smoothly. After install, open the instance, click the settings gear:
      </p>
      <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/modrinth-settings-gear.png"
          alt="The settings gear on the instance page"
          className="block w-full"
        />
      </figure>
      <p>
        Go to <code>Java and memory</code> →{" "}
        <code>Custom memory allocation</code> → set it to{" "}
        <strong>5888 MB</strong> (or higher if you have RAM to spare):
      </p>
      <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/modrinth-memory.png"
          alt="Java and memory settings with 5888 MB allocated"
          className="block w-full"
        />
      </figure>

      <div className="callout">
        <strong>First launch will take longer than normal.</strong> The game
        builds caches and indexes on its first run. After the first successful
        launch, startup drops to ~30 seconds.
      </div>
    </section>
  );
}

function Connect() {
  return (
    <section id="connect">
      <h2>Connect to the server</h2>
      <ol>
        <li>Launch the ZeeZ SMP instance and reach the Minecraft main menu</li>
        <li>
          Click <code>Multiplayer</code>
        </li>
        <li>
          The server might already be in your list from the modpack. If it is,
          select it and click <code>Join Server</code>. If not, click{" "}
          <code>Add Server</code>.
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mc-multiplayer-buttons.png"
              alt="The Multiplayer screen action buttons: Join Server, Direct Connection, Add Server, Edit, Delete, Refresh, Cancel"
              className="block w-full"
            />
          </figure>
        </li>
        <li>
          Set Server Name to anything (e.g. <code>ZeeZ SMP</code>) and enter
          the address below as <code>Server Address</code>:
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-amber-200/70 bg-amber-50 p-2">
            <code className="flex-1 select-all font-mono text-amber-800">
              {SERVER_ADDRESS}
            </code>
            <CopyButton value={SERVER_ADDRESS} />
          </div>
          <figure className="my-3 overflow-hidden rounded-lg border border-amber-200/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mc-edit-server-info.png"
              alt="The Edit Server Info dialog with junglestray.minecra.fr in the Server Address field"
              className="block w-full"
            />
          </figure>
        </li>
        <li>
          Click <code>Done</code>, then double-click the server to join
        </li>
      </ol>

      <div className="callout">
        <strong>Whitelisted server.</strong> If you get kicked with{" "}
        <code>You are not whitelisted</code>, fill out the{" "}
        <a
          href="https://forms.gle/769L7zndCqrqzpRz9"
          target="_blank"
          rel="noopener noreferrer"
        >
          whitelist form
        </a>{" "}
        or ping in <code>#minecraft</code> on Discord.
      </div>
    </section>
  );
}

function Mods() {
  const categories: { name: string; desc: string; examples: string[] }[] = [
    {
      name: "Create & automation",
      desc: "The backbone of the tech side. Kinetic contraptions, factories, trains, drills. Most progression on the server flows through Create.",
      examples: [
        "Create",
        "Create: Oxidized",
        "Copycats+",
        "Contraption Terminals",
        "Createdeco",
      ],
    },
    {
      name: "Decoration & building",
      desc: "Hundreds of new block variants, slabs, stairs, lights, and furniture. Make your base look like somewhere you'd actually live.",
      examples: [
        "Chipped",
        "Beautify",
        "Clutter",
        "Decorative Lamps",
        "Construction Wand",
        "Carry On",
      ],
    },
    {
      name: "Food & cooking",
      desc: "Real recipes with real ingredients. Meals give buffs, drinks have effects, farming actually matters.",
      examples: [
        "Chef's Delight",
        "Crate Delight",
        "AlcoCraftPlus",
        "Comforts",
        "AppleSkin",
      ],
    },
    {
      name: "Adventure & exploration",
      desc: "Expanded structures, biomes, and dimensions. There's reason to leave home.",
      examples: [
        "Deeper Darker",
        "Advanced Netherite",
        "Accessories",
        "Better Climbing",
      ],
    },
    {
      name: "Quality of life",
      desc: "Tiny things that make the game feel less clunky. You'll only notice them when they're missing.",
      examples: [
        "Clumps",
        "Better Mount HUD",
        "Chat Heads",
        "Advancement Plaques",
        "Detail Armor Bar",
        "Crafting Pad",
      ],
    },
    {
      name: "Performance",
      desc: "Optimizations so the server can stay smooth at high render distances with hundreds of mods loaded.",
      examples: ["C2ME", "Debugify", "Chunky", "Accelerated Decay"],
    },
    {
      name: "Atmosphere",
      desc: "Weather, ambient sounds, lighting, connected textures. The details that make the world feel alive.",
      examples: [
        "Ambient Sounds",
        "Cool Rain",
        "Continuity",
        "Connectible Chains",
        "Celestial Configuration",
      ],
    },
    {
      name: "Photography & sharing",
      desc: "Capture and share what you build.",
      examples: ["Camerapture"],
    },
  ];

  return (
    <section id="mods">
      <h2>What&apos;s in the modpack</h2>
      <p>
        384 mods total, grouped roughly into these categories. This isn&apos;t
        a complete list — see <code>mods/</code> in your instance folder for
        the full set.
      </p>

      {categories.map((c) => (
        <div key={c.name}>
          <h3>{c.name}</h3>
          <p>{c.desc}</p>
          <p className="text-sm text-zinc-500">
            Examples:{" "}
            {c.examples.map((e, i) => (
              <span key={e}>
                <code>{e}</code>
                {i < c.examples.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        </div>
      ))}
    </section>
  );
}

function Channels() {
  const channels: { name: string; desc: string }[] = [
    {
      name: "#minecraft",
      desc: "The main hub. Drop your Minecraft username here for the whitelist, post screenshots, share builds, plan stuff, general chatter. If it's about the server, it goes here.",
    },
    {
      name: "#minecraft-help",
      desc: "Stuck? Can't connect, mod won't load, recipe missing, crash on launch. Ask here with what you did and any error text — someone will jump in.",
    },
  ];

  return (
    <section id="channels">
      <h2>Discord channels</h2>
      <p>The community lives in Discord. Here&apos;s what each channel is for:</p>

      <dl className="mt-4 flex flex-col gap-3 not-italic">
        {channels.map((c) => (
          <div
            key={c.name}
            className="grid grid-cols-1 gap-1 rounded-md border border-amber-200/70 bg-amber-50/50 p-3 sm:grid-cols-[160px_1fr] sm:gap-4"
          >
            <dt className="font-mono text-sm font-semibold text-amber-700">
              {c.name}
            </dt>
            <dd className="text-sm text-zinc-700">{c.desc}</dd>
          </div>
        ))}
      </dl>

      <div className="callout">
        <strong>New to the server?</strong> Drop your Minecraft username in{" "}
        <code>#minecraft</code> to get whitelisted. That&apos;s the whole
        onboarding.
      </div>
    </section>
  );
}

function Help() {
  return (
    <section id="help">
      <h2>How you can help</h2>
      <p>
        This is a small community server. It runs on what people put in. Here
        are the ways you can pitch in:
      </p>

      <h3>Test the modpack</h3>
      <p>
        Play normally. If a recipe is missing, a mod crashes, or a feature
        feels off, write it up in <code>#minecraft-help</code>. Include what you did and
        attach the log (Modrinth App → ZeeZ SMP instance → Logs).
      </p>

      <h3>Build something the world needs</h3>
      <p>
        Public farms, shops, a train station, communal spawn decor, sign-post
        directories. If it helps other players, it stays.
      </p>

      <h3>Suggest mods (carefully)</h3>
      <p>
        Drop a Modrinth link in <code>#minecraft</code> with one sentence on
        why it fits. The pack is curated, not bloated — quality over quantity.
        Mods that break Create or add grind get rejected.
      </p>

      <h3>Help new players</h3>
      <p>
        Answer questions in <code>#minecraft-help</code>. Walk someone through Create
        basics. Lend tools. The vibe is set by people, not configs.
      </p>

      <h3>Host events</h3>
      <p>
        Build contests, parkour challenges, mob arena nights, scavenger hunts.
        Pitch the idea in <code>#minecraft</code> and tag BoomBasticZeeZ to
        set up prizes / loot kits.
      </p>
    </section>
  );
}

function Troubleshooting() {
  return (
    <section id="troubleshooting">
      <h2>Troubleshooting</h2>

      <h3>&quot;Can&apos;t connect to server&quot;</h3>
      <p>
        Most common cause: your local DNS cached a failed lookup. Try the
        server address with the port explicitly:
      </p>
      <pre className="codeblock">junglestray.minecra.fr</pre>
      <p>If that still fails, flush your DNS cache:</p>
      <ul>
        <li>
          <strong>macOS:</strong>{" "}
          <code>sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder</code>
        </li>
        <li>
          <strong>Windows:</strong> <code>ipconfig /flushdns</code>
        </li>
      </ul>

      <h3>&quot;You are not whitelisted on this server&quot;</h3>
      <p>
        Expected. Post your Minecraft username in <code>#minecraft</code> on
        Discord.
      </p>

      <h3>
        &quot;Received N registry entries that are unknown to this client&quot;
      </h3>
      <p>
        Your local modpack is out of date — the server has items your client
        doesn&apos;t. Re-download the latest{" "}
        <a href={MODPACK_URL}>.mrpack</a> and reinstall the instance.
      </p>

      <h3>Crashing on launch</h3>
      <p>
        Almost always a Java version issue. The pack needs <code>Java 17</code>{" "}
        or higher. In Modrinth App: Instance → Options → Java &amp; Memory →
        set Java path to a Java 17 install. Memory: 5.5–8 GB recommended.
      </p>

      <h3>Low FPS</h3>
      <p>
        Sodium ships with the pack. If FPS is bad, check Iris/shader settings
        first, then lower render distance to 12 chunks. Pre-generated terrain
        within 1000 blocks of spawn shouldn&apos;t lag — outside that, expect
        chunk-gen stutters until Chunky catches up.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-amber-200/70 pt-6 text-sm text-zinc-500">
      <p>
        ZeeZ SMP Guide · Modpack by BoomBasticZeeZ · Server:{" "}
        <code>{SERVER_ADDRESS}</code>
      </p>
    </footer>
  );
}
