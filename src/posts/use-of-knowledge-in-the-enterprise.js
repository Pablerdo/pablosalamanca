const post = {
  slug: 'use-of-knowledge-in-the-enterprise',
  title: 'The Use of Knowledge in the Enterprise',
  date: '2026-12-09',
  summary:
      'Agent-to-agent messaging and model fine-tuning sit on the same continuum. ',
  body: `
In the agentic era, collaboration with my colleagues has become a frustrating challenge. Strictly, collaboration becomes difficult once each person's *AI agent* has accrued enough 'context' such that human-to-human communication becomes too limited to transmit the relevant information.

When the human communication channel becomes limited, but work still needs to get done, people become [meat proxies](https://gruhn.me/blog/2026-08-03/). If only *agents* could talk to each other and handle that too!

In any case, what is an 'agent' anyways? Does this construct help us understand the solution more effectively or not? If we were to prohibit the word 'agent', how would we need to talk about these new tools?

Today (and for the foreseeable future), "AI agents" are a diverse and increasingly complex veneer over three different constituent pieces:

1. A set of model weights, *W* 
2. A key-value cache, *K* (this is how the "context" is stored)
3. The tool environment *E* that *W* and *K* find themselves in

In order to stay as grounded as possible, let's define an *autoregressor* as the triple *A* = (*W*, *K*, *E*).

The modern enterprise is filling up with *autoregressors,* some in very permissive environments like a developer's Macbook Pro with access to files and internal docs, and others in very constrained ones, like an agentic Slack application with strict permissioning.

Given that most business problems are no longer intelligence-constrained, let us focus on the 'informational' content of the *autoregressors* only, instead of their 'intelligence'.

There are two ways of instilling knowledge into an *autoregressor*.

1. Modifying its KV cache (i.e. giving it context)
2. Modifying its weights (i.e model training)

Fundamentally, the tool environment matters less than it seems: an *autoregressor* only looks around once something tells it to look, usually an enterprise system prompt or a human saying "search the docs", which then flows into the context/KV cache. What matters is what reaches it through the two channels above: its context and its weights.

A message from another autoregressor reaches it through the first channel; a fine-tune reaches it through the second. But from the autoregressor's point of view, they are the same kind of act: both inject information to improve its prior.

Today, *autoregressors* mostly receive messages from humans (i.e. a prompt), [but given that there are going to be order of magnitudes](https://assets.claude.com/0cc541ea7ca88ae952caee54060fba473d45947d.pdf) [^1] more *autoregressors* than humans, we can approximate most prompts to *autoregressors* as coming from other *autoregressors.*

The place I am going with this, is that **"agent-to-agent messaging" and "model fine-tuning" sit on the same continuum**.

{{figure:knowledge-continuum}}

We can split this spectrum into four main points.

1. A message or a prompt writes into one session's KV cache, right now.
2. A skill writes into the caches of many sessions, pulled in when needed.
3. An SFT or RL run writes a "way of working" into a particular checkpoint, shared by many *autoregressors.*
4. At the far end sits the base model, trained once over months and shared by every *autoregressor*.

The two ends of this spectrum have opposite properties. The key-value cache is exact and ephemeral: it holds what it was told, word for word (at this point, mostly), until the session ends. Model weights are lossy and durable: they keep a blurred compression of what they saw.

Why am I even talking about training models? I do believe that the [reverse information paradox](https://snscratchpad.com/posts/reverse-information-paradox/) is dealt with by companies post-training and owning their checkpoints, for most business critical tasks. 

Today, the movement of the knowledge across this continuum is not automated, nor monitored in any meaningful way. Skills are written and maintained haphazardly by engineers tired of writing the same prompt again, and fine-tuning is done very sparsely and manually (compared to how it will be done in the future) by teams trying to achieve a particular confidence on a very defined task.

There exists a need for an **overarching process** which can **observe how knowledge is used across an enterprise, classify each piece according to its properties, and continuously route it to the right point on the continuum (and pull it back when it goes stale).**

Let us call this overarching process the **Allocator.**

The natural starting point will be the most transited communication platform in an Enterprise, [the agentic message board](https://matisa.ai). For each bit of information shared in the message board, two properties decide where it should sit in the continuum: its volatility (propensity to become stale), and whether it is a fact or a procedure. Training takes time, so anything that changes faster than a training run is obsolete before the checkpoint finishes. Facts also have to be exact and traceable, so they belong in messages, files, or databases pulled into a context on demand. Procedures need to happen reliably without being re-prompted every time, so stable, frequent ones belong in skills and eventually in the weights (through SFT from examples, or RL when the result can be checked cheaply).

## The case for the Allocator getting more valuable

As AI adoption deepens and widens, the "amount of work per unit time" at the Enterprise will increase. There are two forces at play here.

This means that, on average, the 'volatility' of each bit of information increases. If the Enterprise works twice as fast, many facts, milestones, and details that we'd like each *autoregressor* to know would go staler, faster. Thus, it stands to reason that there is a bias *against* model training in a faster moving environment, given that we'd like to put less emphasis on durable information stores (i.e. weights), and more towards ephemeral, cheap stores (KV caches).

Conversely, what allows the increase of the 'rate of work' is an ever larger amount of *autoregressors* doing work at the same time. Viewed this way, it stands to reason that there is a larger base upon which to amortize a given training run! Thus, viewed through the lens of the amount of knowledge reused per unit time, there should instead be a bias towards training!

None of the above two points are the full story. Instead, speed of work does not simplify the problem by pushing everything to one end of the spectrum. It pulls the two ends further apart. Facts get pushed harder into ephemeral context because they expire faster, while procedures get pulled harder into weights because they are executed far more often.

The cost of putting a piece of knowledge in the wrong place scales directly with volume. A stale fact trained into weights now gets repeated across thousands of concurrent *autoregressors*, and a stable procedure left in context gets paid for in tokens on every single run. As an enterprise runs more of its work through *autoregressors*, the gap between good allocation and bad allocation becomes a larger differentiator. 

In short:

1) The rate at which AI tools accrue context outside of employee's brains outpaces the human communication bandwidth. 
2) The agentic message board will serve an important function in circumventing this bottleneck.
3) The aforementioned message board solves a special case of a broader task, that of allocating each bit of enterprise knowledge to the right *autoregressor*, which may be done via a prompt/message, training run or anything in between.
4) The categorization of each bit of information at scale will be an important function in the economy once humans are not aware of every single business process.

[^1]: Anthropic's report came out seven days after I finished writing this, but I added it as it makes this point very clear. See page 6 of the report.
`,
};

export default post;
