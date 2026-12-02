const post = {
  slug: 'no-white-collar-jobs-lost',
  title: 'AI Will Not Cost a Single White-Collar Job',
  date: '2026-11-29',
  summary:
      'Comparative advantage and diminishing returns to intelligence mean AI changes what knowledge workers do, not whether they work.',
  draft: true,
  body: `
Here is my controversial opinion: zero white-collar jobs will be lost to AI.

Not "fewer than people fear." Zero, on net. Individual roles will change, some job titles will disappear, and plenty of people will have to learn new tools. But the total amount of white-collar work for humans won't shrink because of AI. Two ideas from economics explain why, and neither is new: **comparative advantage** and **diminishing returns**.

## Being better at everything is not enough

The usual argument for mass displacement goes like this. AI will soon be better than humans at writing, coding, analysis, and law, so firms will use AI for all of it and humans will have nothing left to do.

That argument mixes up *absolute* advantage with *comparative* advantage. Ricardo worked this out in 1817. Even if one party is better at every task, both parties still gain by specializing, because what matters is the **opportunity cost** of each task, not raw ability.

Say a brilliant lawyer is also the fastest typist in the firm. She still hires a typist. Every hour she spends typing is an hour she doesn't spend on work that only she can do. Her being better at typing doesn't matter. What matters is that her time is worth more somewhere else.

AI has the same constraint. Compute is finite. GPUs, power, datacenters, and inference capacity are all scarce, and every token spent on one task is a token not spent on another. As AI gets more capable, the value of its *best* uses goes up: drug discovery, chip design, frontier research, running whole systems. That raises the opportunity cost of pointing it at everything else. The rest of the work keeps going to the people whose time is relatively cheaper to spend on it.

So the question isn't "can AI do this job?" It's "is this job the best use of the next unit of compute?" For most jobs, for a long time, the answer is no.

## Intelligence has diminishing returns

The second idea is that intelligence isn't the bottleneck in most white-collar work.

Look at what actually takes time in a typical knowledge job: waiting on other people, getting buy-in, building trust with a client, understanding what a stakeholder actually wants, being accountable when something goes wrong, dealing with regulation, and testing ideas against a real world that moves at its own pace. A model that's twice as smart doesn't make a counterparty answer email twice as fast, a clinical trial finish twice as fast, or a board decide twice as fast.

When the bottleneck is somewhere else, each extra unit of intelligence buys less and less. Going from no help to a competent assistant is a huge jump. Going from a very good assistant to a superhuman one barely changes how fast a deal closes or how long a project takes. Past a certain point, the limiting factors are coordination, trust, physical reality, and human judgment about what's worth doing. That's where people stay essential.

## What actually happens

Put the two ideas together and you get a different picture than mass unemployment:

- **The work moves up the stack.** People spend less time producing first drafts and more time deciding, directing, checking, and owning outcomes.
- **Demand grows.** When something gets cheaper to produce, we usually want much more of it. Spreadsheets didn't eliminate accountants. They made financial analysis cheap enough that every company wanted a lot more of it.
- **The bottlenecks become the jobs.** Wherever intelligence stops being scarce, the scarce thing becomes the valuable thing: trust, taste, accountability, relationships, and knowing what problem to solve.

## The strongest objection

The best counterargument is that comparative advantage guarantees humans *some* work, not *well-paid* work. If compute gets cheap enough, the opportunity cost of using AI for routine tasks drops toward zero, and the wage humans can earn for competing with it drops too. Horses kept a comparative advantage over cars in a few niches and still mostly vanished from the economy.

I take this seriously, but I think it misreads the constraint. Horses were never the ones *deciding* what the economy wanted. Humans are both the workers and the customers, and the demand for human judgment, accountability, and trust is set by humans. As long as people are the ones who bear the consequences of decisions, people will be paid to make them.

*More on this in a future post.*
`,
};

export default post;
