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

export default function Home() {
  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <div className="flex flex-col items-center text-center gap-8">
          <Image
            src="/cover.jpeg"
            alt="FusionClaw"
            width={280}
            height={280}
            className="rounded-2xl"
            priority
          />
          <div>
            <h1 className="text-5xl font-bold tracking-tight mb-4">
              FusionClaw
            </h1>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Context fusion beats agent chat. Merge agent context windows
              instead of making them talk.
            </p>
          </div>
          <div className="flex gap-4 mt-2">
            <a
              href="https://github.com/1dolinski/fusionclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-neutral-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href="#benchmark"
              className="px-6 py-3 border border-neutral-700 text-neutral-300 font-semibold rounded-lg hover:border-neutral-500 hover:text-white transition-colors"
            >
              See Benchmark
            </a>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="p-8 rounded-xl border border-red-900/40 bg-red-950/20">
            <h3 className="text-lg font-semibold text-red-400 mb-4">
              Agent Chat (Today)
            </h3>
            <ul className="space-y-3 text-neutral-400">
              <li className="flex gap-3">
                <span className="text-red-500 mt-0.5">✕</span>
                <span>Lossy — each hop compresses via natural language</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 mt-0.5">✕</span>
                <span>Sequential — agents take turns generating tokens</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 mt-0.5">✕</span>
                <span>N+1 LLM calls minimum per query</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 mt-0.5">✕</span>
                <span>Debug by reading 50 pages of chat logs</span>
              </li>
            </ul>
          </div>
          <div className="p-8 rounded-xl border border-emerald-900/40 bg-emerald-950/20">
            <h3 className="text-lg font-semibold text-emerald-400 mb-4">
              Context Fusion (FusionClaw)
            </h3>
            <ul className="space-y-3 text-neutral-400">
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5">✓</span>
                <span>Lossless — raw context merged directly</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5">✓</span>
                <span>Parallel — all agents run simultaneously</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5">✓</span>
                <span>1 LLM call for synthesis</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-500 mt-0.5">✓</span>
                <span>Inspect structured state objects</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              step: "1",
              title: "Define Claws",
              desc: "Specialist agents that do one thing well",
            },
            {
              step: "2",
              title: "Export State",
              desc: "Structured data — not chat messages",
            },
            {
              step: "3",
              title: "Fuse Contexts",
              desc: "Merge into one window, handle overflow",
            },
            {
              step: "4",
              title: "Synthesize",
              desc: "One LLM call on the full fused context",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="text-center p-6 rounded-xl border border-neutral-800 bg-neutral-900/50"
            >
              <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center mx-auto mb-4 text-sm font-bold text-neutral-300">
                {item.step}
              </div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benchmark */}
      <section id="benchmark" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Benchmark</h2>
        <p className="text-center text-neutral-500 mb-10 max-w-xl mx-auto">
          Same task. Same data. Same LLM (gpt-4o-mini). Agent chat vs context
          fusion.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className="py-3 px-4 text-neutral-400 font-medium">Metric</th>
                <th className="py-3 px-4 text-neutral-400 font-medium text-right">
                  Agent Chat
                </th>
                <th className="py-3 px-4 text-neutral-400 font-medium text-right">
                  Fusion
                </th>
                <th className="py-3 px-4 text-neutral-400 font-medium text-right">
                  Delta
                </th>
              </tr>
            </thead>
            <tbody>
              {benchmarkData.map((row) => (
                <tr
                  key={row.metric}
                  className="border-b border-neutral-800/50 hover:bg-neutral-900/50 transition-colors"
                >
                  <td className="py-3 px-4 font-medium">{row.metric}</td>
                  <td className="py-3 px-4 text-right text-neutral-400 font-[family-name:var(--font-geist-mono)]">
                    {row.chat}
                  </td>
                  <td className="py-3 px-4 text-right text-white font-[family-name:var(--font-geist-mono)]">
                    {row.fusion}
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-semibold font-[family-name:var(--font-geist-mono)] ${
                      row.better ? "text-emerald-400" : "text-neutral-500"
                    }`}
                  >
                    {row.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-neutral-600 text-sm mt-6">
          Run it yourself:{" "}
          <code className="bg-neutral-800 px-2 py-1 rounded text-neutral-400">
            python -m benchmarks.run_benchmark --model openai/gpt-4o-mini
          </code>
        </p>
      </section>

      {/* Quickstart */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Quickstart</h2>
        <p className="text-center text-neutral-500 mb-10">
          Three deps. Ten files. One API surface.
        </p>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800 bg-neutral-900/80">
            <div className="w-3 h-3 rounded-full bg-neutral-700" />
            <div className="w-3 h-3 rounded-full bg-neutral-700" />
            <div className="w-3 h-3 rounded-full bg-neutral-700" />
            <span className="ml-2 text-xs text-neutral-600">quickstart.py</span>
          </div>
          <pre className="p-6 overflow-x-auto text-sm leading-relaxed font-[family-name:var(--font-geist-mono)] text-neutral-300">
            <code>{codeQuickstart}</code>
          </pre>
        </div>
        <div className="flex justify-center gap-4 mt-8">
          <code className="bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-lg text-sm text-neutral-400">
            pip install -e &quot;.[dev]&quot;
          </code>
        </div>
      </section>

      {/* ERC-8004 */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">On-Chain Agent Registry</h2>
          <p className="text-neutral-500 max-w-xl mx-auto">
            Register claws as ERC-8004 agents. Pull any on-chain agent into your
            fusion pipeline. Powered by{" "}
            <a
              href="https://www.8004scan.io/agents"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors"
            >
              8004scan
            </a>{" "}
            and{" "}
            <a
              href="https://rnwy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 underline underline-offset-4 hover:text-white transition-colors"
            >
              RNWY
            </a>
            .
          </p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800 bg-neutral-900/80">
            <div className="w-3 h-3 rounded-full bg-neutral-700" />
            <div className="w-3 h-3 rounded-full bg-neutral-700" />
            <div className="w-3 h-3 rounded-full bg-neutral-700" />
            <span className="ml-2 text-xs text-neutral-600">erc8004.py</span>
          </div>
          <pre className="p-6 overflow-x-auto text-sm leading-relaxed font-[family-name:var(--font-geist-mono)] text-neutral-300">
            <code>{codeErc8004}</code>
          </pre>
        </div>
      </section>

      {/* Roadmap */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Roadmap</h2>
        <div className="space-y-4">
          {roadmapItems.map((item) => (
            <div
              key={item.version}
              className={`flex items-start gap-4 p-5 rounded-xl border transition-colors ${
                item.status === "shipped"
                  ? "border-emerald-900/40 bg-emerald-950/10"
                  : item.status === "next"
                  ? "border-amber-900/40 bg-amber-950/10"
                  : "border-neutral-800 bg-neutral-900/30"
              }`}
            >
              <span
                className={`shrink-0 px-2.5 py-1 rounded text-xs font-bold font-[family-name:var(--font-geist-mono)] ${
                  item.status === "shipped"
                    ? "bg-emerald-900/50 text-emerald-400"
                    : item.status === "next"
                    ? "bg-amber-900/50 text-amber-400"
                    : "bg-neutral-800 text-neutral-500"
                }`}
              >
                {item.version}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold">{item.title}</h4>
                  {item.status === "shipped" && (
                    <span className="text-xs text-emerald-500">shipped</span>
                  )}
                  {item.status === "next" && (
                    <span className="text-xs text-amber-500">up next</span>
                  )}
                </div>
                <p className="text-sm text-neutral-500 mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-neutral-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <span>MIT License</span>
          <div className="flex gap-6">
            <a
              href="https://github.com/1dolinski/fusionclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.8004scan.io/agents"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-400 transition-colors"
            >
              8004scan
            </a>
            <a
              href="https://rnwy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-400 transition-colors"
            >
              RNWY
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
