import Image from "next/image";

const benchmarkData = [
  { metric: "Total tokens", chat: "5,267", fusion: "2,954", delta: "-44%", better: true },
  { metric: "Wall time", chat: "33.1s", fusion: "14.8s", delta: "-55%", better: true },
  { metric: "LLM calls", chat: "3", fusion: "1", delta: "-67%", better: true },
  { metric: "Est. cost", chat: "$0.0289", fusion: "$0.0114", delta: "-60%", better: true },
  { metric: "Facts retained", chat: "5/10", fusion: "7/10", delta: "+40%", better: true },
  { metric: "Quality (1-10)", chat: "9.0", fusion: "9.0", delta: "0%", better: false },
];

const roadmapItems = [
  { version: "v0.1", title: "Core Library + Benchmark", status: "shipped", description: "Context fuser, orchestrator, chat-vs-fusion benchmark with real numbers" },
  { version: "v0.1.1", title: "ERC-8004 Integration", status: "shipped", description: "Register claws on-chain, wrap on-chain agents as claws via RNWY API" },
  { version: "v0.2", title: "Claw Registry + Priority Weights", status: "next", description: "Embedding-based auto-discovery of relevant claws, deeper compression tiers" },
  { version: "v0.3", title: "Combinatory Claws", status: "planned", description: "Spawn new agents from fused context, recursive fusion chains" },
  { version: "v0.4", title: "Real-World Claws", status: "planned", description: "Web search, code analysis, MCP integration, OpenClaw bridge" },
  { version: "v0.5", title: "Benchmark Suite", status: "planned", description: "N-claw scaling, cross-model comparison, more scenarios" },
  { version: "v0.6", title: "K/V Cache Sharing", status: "planned", description: "Skip text entirely — merge raw model state between agents" },
];

const codeQuickstart = `from fusionclaw import BaseClaw, Fact, Orchestrator, StateObject

class PricingClaw(BaseClaw):
    claw_id = "pricing"
    description = "Analyzes competitor pricing"

    async def run(self, input: str) -> StateObject:
        return StateObject(
            claw_id=self.claw_id,
            summary="Competitor cut enterprise pricing 15%",
            key_facts=[Fact(key="new_price", value="$85/mo")],
            raw_context="...full research notes...",
            token_count=1200,
        )

orch = Orchestrator(claws=[PricingClaw(), FeaturesClaw()])
result = await orch.query("How does competitor X compare?")
print(result.answer)`;

const codeErc8004 = `from fusionclaw import ERC8004Claw, Orchestrator, register_claw

# Register your claw on-chain (one POST, gas covered)
await register_claw(my_claw, wallet_address="0x...", chain="base")

# Pull any on-chain agent into a fusion pipeline
onchain_agent = ERC8004Claw(metadata_from_8004scan)
orch = Orchestrator(claws=[my_claw, onchain_agent])
result = await orch.query("analyze this")`;

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" width="20" height="20">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      {/* Nav */}
      <nav className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
        <span className="font-bold text-lg tracking-tight">FusionClaw</span>
        <div className="flex items-center gap-6 text-sm">
          <a href="#benchmark" className="text-neutral-500 hover:text-neutral-900 transition-colors">
            Benchmark
          </a>
          <a href="#quickstart" className="text-neutral-500 hover:text-neutral-900 transition-colors">
            Quickstart
          </a>
          <a href="#roadmap" className="text-neutral-500 hover:text-neutral-900 transition-colors">
            Roadmap
          </a>
          <a
            href="https://github.com/1dolinski/fusionclaw"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <GitHubIcon />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-20">
        <div className="flex flex-col items-center text-center gap-8">
          <Image
            src="/cover.jpeg"
            alt="FusionClaw"
            width={240}
            height={240}
            className="rounded-2xl shadow-lg"
            priority
          />
          <div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-5">
              Context fusion beats
              <br />
              <span className="text-emerald-600">agent chat</span>
            </h1>
            <p className="text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Multi-agent systems make agents talk to each other. That&apos;s slow, lossy, and expensive.
              FusionClaw merges their context windows directly — 44% fewer tokens, 55% faster, 60% cheaper.
            </p>
          </div>
          <div className="flex gap-3 mt-2">
            <a
              href="https://github.com/1dolinski/fusionclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white font-semibold rounded-lg hover:bg-neutral-800 transition-colors shadow-sm"
            >
              <GitHubIcon />
              View on GitHub
            </a>
            <a
              href="#benchmark"
              className="px-6 py-3 border border-neutral-300 text-neutral-700 font-semibold rounded-lg hover:border-neutral-400 hover:bg-neutral-100 transition-colors"
            >
              See Benchmark
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "-44%", label: "Tokens" },
            { value: "-55%", label: "Latency" },
            { value: "-60%", label: "Cost" },
            { value: "+40%", label: "Fact retention" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-emerald-600 font-[family-name:var(--font-geist-mono)]">
                {stat.value}
              </div>
              <div className="text-sm text-neutral-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-red-200 bg-red-50/60">
            <h3 className="text-lg font-semibold text-red-700 mb-5">
              Agent Chat (Today)
            </h3>
            <ul className="space-y-4 text-neutral-600">
              <li className="flex gap-3">
                <span className="text-red-400 mt-0.5 shrink-0">&#10005;</span>
                <span>Lossy — each hop compresses via natural language</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 mt-0.5 shrink-0">&#10005;</span>
                <span>Sequential — agents take turns generating tokens</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 mt-0.5 shrink-0">&#10005;</span>
                <span>N+1 LLM calls minimum per query</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 mt-0.5 shrink-0">&#10005;</span>
                <span>Debug by reading 50 pages of chat logs</span>
              </li>
            </ul>
          </div>
          <div className="p-8 rounded-2xl border border-emerald-200 bg-emerald-50/60">
            <h3 className="text-lg font-semibold text-emerald-700 mb-5">
              Context Fusion (FusionClaw)
            </h3>
            <ul className="space-y-4 text-neutral-600">
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                <span>Lossless — raw context merged directly</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                <span>Parallel — all agents run simultaneously</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                <span>1 LLM call for synthesis</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                <span>Inspect structured state objects</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-14">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Define Claws", desc: "Specialist agents that do one thing well" },
              { step: "2", title: "Export State", desc: "Structured data — not chat messages" },
              { step: "3", title: "Fuse Contexts", desc: "Merge into one window, handle overflow" },
              { step: "4", title: "Synthesize", desc: "One LLM call on the full fused context" },
            ].map((item) => (
              <div
                key={item.step}
                className="text-center p-7 rounded-2xl border border-neutral-200 bg-neutral-50/50 hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5 text-sm font-bold">
                  {item.step}
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-neutral-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmark */}
      <section id="benchmark" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-3">Benchmark</h2>
        <p className="text-center text-neutral-500 mb-12 max-w-xl mx-auto">
          Same task. Same data. Same LLM (gpt-4o-mini). Agent chat vs context fusion.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="py-4 px-5 text-neutral-500 font-medium text-sm">Metric</th>
                <th className="py-4 px-5 text-neutral-500 font-medium text-sm text-right">Agent Chat</th>
                <th className="py-4 px-5 text-neutral-500 font-medium text-sm text-right">Fusion</th>
                <th className="py-4 px-5 text-neutral-500 font-medium text-sm text-right">Delta</th>
              </tr>
            </thead>
            <tbody>
              {benchmarkData.map((row, i) => (
                <tr
                  key={row.metric}
                  className={`${i < benchmarkData.length - 1 ? "border-b border-neutral-100" : ""} hover:bg-neutral-50/80 transition-colors`}
                >
                  <td className="py-4 px-5 font-medium">{row.metric}</td>
                  <td className="py-4 px-5 text-right text-neutral-400 font-[family-name:var(--font-geist-mono)] text-sm">
                    {row.chat}
                  </td>
                  <td className="py-4 px-5 text-right text-neutral-900 font-semibold font-[family-name:var(--font-geist-mono)] text-sm">
                    {row.fusion}
                  </td>
                  <td
                    className={`py-4 px-5 text-right font-bold font-[family-name:var(--font-geist-mono)] text-sm ${
                      row.better ? "text-emerald-600" : "text-neutral-400"
                    }`}
                  >
                    {row.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-neutral-400 text-sm mt-6">
          Run it yourself:{" "}
          <code className="bg-neutral-100 border border-neutral-200 px-2 py-1 rounded text-neutral-600 text-xs font-[family-name:var(--font-geist-mono)]">
            python -m benchmarks.run_benchmark --model openai/gpt-4o-mini
          </code>
        </p>
      </section>

      {/* Quickstart */}
      <section id="quickstart" className="bg-white border-y border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-3">Quickstart</h2>
          <p className="text-center text-neutral-500 mb-12">
            Three deps. Ten files. One API surface.
          </p>
          <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-lg">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-amber-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
              <span className="ml-2 text-xs text-neutral-500">quickstart.py</span>
            </div>
            <pre className="p-6 overflow-x-auto text-sm leading-relaxed font-[family-name:var(--font-geist-mono)] text-neutral-300">
              <code>{codeQuickstart}</code>
            </pre>
          </div>
          <div className="flex justify-center mt-8">
            <code className="bg-neutral-100 border border-neutral-200 px-5 py-2.5 rounded-lg text-sm text-neutral-600 font-[family-name:var(--font-geist-mono)]">
              pip install -e &quot;.[dev]&quot;
            </code>
          </div>
        </div>
      </section>

      {/* ERC-8004 */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">On-Chain Agent Registry</h2>
          <p className="text-neutral-500 max-w-xl mx-auto">
            Register claws as ERC-8004 agents. Pull any on-chain agent into your
            fusion pipeline. Powered by{" "}
            <a
              href="https://www.8004scan.io/agents"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-700 underline underline-offset-4 decoration-neutral-300 hover:text-neutral-900 hover:decoration-neutral-500 transition-colors"
            >
              8004scan
            </a>{" "}
            and{" "}
            <a
              href="https://rnwy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-700 underline underline-offset-4 decoration-neutral-300 hover:text-neutral-900 hover:decoration-neutral-500 transition-colors"
            >
              RNWY
            </a>
            .
          </p>
        </div>
        <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-lg">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-amber-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-400/80" />
            <span className="ml-2 text-xs text-neutral-500">erc8004.py</span>
          </div>
          <pre className="p-6 overflow-x-auto text-sm leading-relaxed font-[family-name:var(--font-geist-mono)] text-neutral-300">
            <code>{codeErc8004}</code>
          </pre>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="bg-white border-y border-neutral-200">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">Roadmap</h2>
          <div className="space-y-3">
            {roadmapItems.map((item) => (
              <div
                key={item.version}
                className={`flex items-start gap-4 p-5 rounded-xl border transition-all ${
                  item.status === "shipped"
                    ? "border-emerald-200 bg-emerald-50/50"
                    : item.status === "next"
                    ? "border-amber-200 bg-amber-50/50"
                    : "border-neutral-200 bg-neutral-50/30"
                }`}
              >
                <span
                  className={`shrink-0 px-2.5 py-1 rounded text-xs font-bold font-[family-name:var(--font-geist-mono)] ${
                    item.status === "shipped"
                      ? "bg-emerald-100 text-emerald-700"
                      : item.status === "next"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  {item.version}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{item.title}</h4>
                    {item.status === "shipped" && (
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                        shipped
                      </span>
                    )}
                    {item.status === "next" && (
                      <span className="text-xs font-medium text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">
                        up next
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-500 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Stop making agents chat.</h2>
        <p className="text-neutral-500 mb-8 max-w-md mx-auto">
          Fuse their contexts instead. Three deps, ten files, one API call.
        </p>
        <a
          href="https://github.com/1dolinski/fusionclaw"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-900 text-white font-semibold rounded-lg hover:bg-neutral-800 transition-colors shadow-sm"
        >
          <GitHubIcon />
          Get Started on GitHub
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-400">
          <span>MIT License</span>
          <div className="flex gap-6">
            <a
              href="https://github.com/1dolinski/fusionclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-600 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.8004scan.io/agents"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-600 transition-colors"
            >
              8004scan
            </a>
            <a
              href="https://rnwy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-600 transition-colors"
            >
              RNWY
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
