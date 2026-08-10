import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Mic, Target, Users, Clock, Trophy, Laugh, Lightbulb, Repeat, Heart } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/FaqSection';
import ArticleDates from '@/components/ArticleDates';
import { howToSchema, articleSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { funnyFaqs } from '@/lib/faqs';
import { contentDates } from '@/lib/content-dates';

// Title stays under ~39 chars so the "| Best Man Speech AI" template does not
// push the rendered <title> past the ~60-char SERP truncation point.
export const metadata: Metadata = {
  title: 'How to Write a Funny Best Man Speech',
  description:
    'How to write a funny best man speech that actually lands — where the laughs come from, the jokes that always die, how far to roast him, and a full example.',
  keywords:
    'funny best man speech, funny best man speech examples, best man speech jokes, how to be funny best man speech, best man speech one liners, humorous best man speech',
  openGraph: {
    title: 'How to Write a Funny Best Man Speech',
    description:
      'Laughs come from detail, not punchlines. The three tests for how far you can go, the jokes that always die, and a full worked example.',
    type: 'article',
    url: 'https://www.bestmanspeechai.com/funny-best-man-speech',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Write a Funny Best Man Speech',
    description:
      'Where the laughs actually come from, the jokes that always die, and how far you can go.',
  },
  alternates: {
    canonical: 'https://www.bestmanspeechai.com/funny-best-man-speech',
  },
};

const speechTips = {
  dos: [
    { text: 'Mock the things he chose, never the things he cannot change.', icon: CheckCircle },
    { text: 'Build jokes out of specific true detail rather than punchlines.', icon: CheckCircle },
    { text: 'Find one running trait and get three laughs out of it.', icon: CheckCircle },
    { text: 'Turn every roast back into warmth before you move on.', icon: CheckCircle },
    { text: 'Test the whole thing out loud on one person who was not there.', icon: CheckCircle },
  ],
  donts: [
    { text: "Don't open cold with a gag — open with a line and a story.", icon: XCircle },
    { text: "Don't write more than three or four real jokes into four minutes.", icon: XCircle },
    { text: "Don't use marriage-is-a-prison material. It insults the couple.", icon: XCircle },
    { text: "Don't pause waiting for a laugh. Carry on at the same pace.", icon: XCircle },
    { text: "Don't let the funny speech end funny — land it sincerely.", icon: XCircle },
  ],
};

const writingSteps = [
  {
    step: '1',
    title: 'Find the Running Trait',
    description:
      'Stop hunting for jokes and look for the thing he does every single time. He is never on time, he cannot admit he is lost, he owns eleven identical shirts. A trait gives you three laughs from one idea and a sincere turn at the end, because every trait has a generous version of itself hiding inside it.',
    icon: Target,
  },
  {
    step: '2',
    title: 'Write to the Detail, Not the Punchline',
    description:
      'Wedding laughs come almost entirely from specificity. "He is a bad cook" is nothing. "He served us a lasagne with the cardboard still in it, and defended it" is a laugh, and you did not have to write a joke — you just had to remember accurately. Detail is far easier to produce than wit, and it works better.',
    icon: Lightbulb,
  },
  {
    step: '3',
    title: 'Use the Rule of Three, Then Turn',
    description:
      'Two ordinary items and a third that breaks the pattern is the most reliable structure in comedy, and it takes ten seconds to build. Use it once — twice at most. Then pivot on the same trait: the man who cannot walk away from a problem is also the man who drove four hours when you needed him.',
    icon: Repeat,
  },
  {
    step: '4',
    title: 'Test It on One Person',
    description:
      'Read the whole thing aloud to somebody who was not present for any of it. Anything you have to explain will die in a room of a hundred and twenty. Watch for the polite smile rather than the laugh — that means the line is fond, not funny, which is fine mid-speech but cannot carry your opening.',
    icon: Users,
  },
];

const deadJokes = [
  {
    joke: 'Ball and chain, last day of freedom, "he had a good run"',
    why: 'The premise is that he has just made a mistake, in front of the person he made it with. It is the single most common way a best man insults the couple while trying to be funny.',
  },
  {
    joke: 'The fake speech, the wrong notes, the pretend cue cards',
    why: 'Every room has seen it. It also spends your best thirty seconds — the moment the room is most attentive — on a bit that carries no information about the groom.',
  },
  {
    joke: 'Reading out his texts, emails, or dating profile',
    why: 'It reads as a betrayal even when it is mild, and it puts the room in the uncomfortable position of laughing at something he did not agree to share.',
  },
  {
    joke: 'Anything involving an ex-partner',
    why: 'There is no version of this that works. Not a hint, not an initial, not "we don\'t talk about Vegas". His partner is standing right there and so, frequently, is her family.',
  },
  {
    joke: 'The long inside joke with six people in on it',
    why: 'Six people laugh, ninety wait, and the room cools by exactly the amount you need for the next joke to work. If it matters, translate it in a line so everyone is in.',
  },
  {
    joke: 'Jokes about his weight, his hairline, or his salary',
    why: 'Things he did not choose. Mocking a decision is affectionate; mocking a circumstance is just a smaller person doing it in public.',
  },
];

const roastTests = [
  {
    title: 'The grandmother test',
    icon: Heart,
    body: 'Picture the oldest person in the room hearing this line with no context. If it needs an apology, a wince, or a "sorry, Nan", it belongs at the bachelor party. This is not about being tame — it is about the fact that a room laughs together or not at all.',
  },
  {
    title: 'The tomorrow test',
    icon: Clock,
    body: 'Would he be glad this was said, out loud, when he thinks about it tomorrow? Not "would he forgive it" — would he be glad. A best man speech is a gift with jokes in it, and the groom should finish the day pleased you were the one holding the microphone.',
  },
  {
    title: 'The punching test',
    icon: Target,
    body: 'Are you mocking a choice or a circumstance? His terrible parking, his refusal to read instructions, his 2014 jacket are all choices and all fair. His appearance, his family, his job, his ex-partners are not. Choices are funny; circumstances are just cruel.',
  },
];

export default function FunnyBestManSpeechPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={howToSchema({
          name: 'How to Write a Funny Best Man Speech',
          description:
            'A four-step plan for writing a funny best man speech — finding the running trait, building jokes from specific detail, using the rule of three and the sincere turn, and testing the material before the day.',
          path: '/funny-best-man-speech',
          totalTime: 'PT1H',
          // Derived from writingSteps so the markup cannot drift from the page.
          steps: writingSteps.map(({ title, description }) => ({ title, description })),
        })}
      />
      <JsonLd
        data={articleSchema({
          headline: 'How to Write a Funny Best Man Speech That Actually Lands',
          description:
            'How to write a funny best man speech that actually lands — where the laughs come from, the jokes that always die, how far to roast him, and a full example.',
          path: '/funny-best-man-speech',
          datePublished: contentDates['/funny-best-man-speech'].published,
          dateModified: contentDates['/funny-best-man-speech'].updated,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Funny Best Man Speech', path: '/funny-best-man-speech' },
        ])}
      />
      <JsonLd data={faqSchema(funnyFaqs, '/funny-best-man-speech')} />

      <div className="container mx-auto px-4 py-24">
        {/* Header Section */}
        <div className="text-center mb-20">
          <Laugh className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6 glow-text">
            How to Write a <span className="text-primary">Funny Best Man Speech</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-6">
            Wedding laughs come from accurate detail, not from jokes. Which is excellent news, because
            remembering something precisely is much easier than being witty on demand.
          </p>

          {/* Front-loaded, self-contained answer — see the note on the
              how-to-write-a-speech page for why this leads. */}
          <div className="max-w-3xl mx-auto mb-6 text-left bg-card border border-border/60 rounded-2xl px-6 py-6">
            <p className="text-muted-foreground leading-relaxed">
              A funny best man speech needs{' '}
              <strong className="text-foreground">three or four real laughs in three to five minutes</strong>,
              not a joke every twenty seconds. Build them from one running trait — something he does
              every time — and make each laugh out of a specific true detail rather than a punchline,
              because specificity is what a wedding room responds to. Mock the things he chose, never
              the things he cannot change: his terrible parking is fair, his hairline is not. Skip the
              material every room has already heard — ball-and-chain jokes, fake cue cards, reading out
              his texts, and anything at all involving an ex. Use the rule of three once, then pivot on
              the same trait into the sincere turn, because the humour exists to earn the ending rather
              than replace it. Test the whole speech out loud on one person who was not there: anything
              you have to explain will not survive the room.
            </p>
          </div>

          <div className="mb-8">
            <ArticleDates path="/funny-best-man-speech" />
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground mb-10">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>7 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <Laugh className="w-5 h-5" />
              <span>3–4 real laughs</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Mixed-age room</span>
            </div>
          </div>

          <Link href="/creator#start">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
              Write Your Speech
            </Button>
          </Link>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">

          {/* Where laughs come from */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Where the Laughs Actually Come From
            </h2>
            <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Almost everybody writing a best man speech starts by trying to think of jokes. It is
                the wrong end of the problem, and it is why so many drafts end up as a list of
                one-liners bolted to a story that would have been funnier on its own.
              </p>
              <p>
                <strong className="text-foreground">Specificity does the work.</strong>{' '}
                &quot;He is disorganised&quot; gets nothing. &quot;He turned up to my wedding with two
                left shoes and a printed map of the wrong hotel&quot; gets a laugh, and you did not
                write a joke — you remembered accurately. Every reliable laugh in a wedding speech is a
                detail nobody expected you to still have.
              </p>
              <p>
                <strong className="text-foreground">The room wants you to succeed.</strong>{' '}
                A wedding audience is the friendliest crowd you will ever face — fed, seated, already
                fond of the groom, and slightly drunk. They will laugh at material that would die in a
                comedy club. What they will not do is follow a joke that needs explaining, or laugh at
                someone in the room who has not agreed to be laughed at.
              </p>
              <p>
                <strong className="text-foreground">Funny is the vehicle, not the destination.</strong>{' '}
                The speeches people talk about afterwards are sincere ones with three great laughs, not
                joke-dense ones with a sentiment stapled to the end. Humour buys the room&apos;s
                attention. The last ninety seconds are what you spend it on.
              </p>
            </div>
          </section>

          {/* Do's and Don'ts Section */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-12">
              What Works and What Doesn&apos;t
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card border-primary/30">
                <CardHeader className="bg-primary/10">
                  <CardTitle className="font-display text-2xl font-medium text-primary flex items-center gap-3">
                    <CheckCircle className="w-6 h-6" />
                    The Do&apos;s
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-4">
                    {speechTips.dos.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <tip.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{tip.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card border-destructive/30">
                <CardHeader className="bg-destructive/10">
                  <CardTitle className="font-display text-2xl font-medium text-destructive flex items-center gap-3">
                    <XCircle className="w-6 h-6" />
                    The Don&apos;ts
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-4">
                    {speechTips.donts.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <tip.icon className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{tip.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Step-by-Step Guide */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-12">
              Your 4-Step Plan
            </h2>
            <div className="space-y-6">
              {writingSteps.map((step, index) => (
                <Card key={step.step} id={`step-${index + 1}`} className="bg-card border-border/60 hover:border-primary/40 transition-colors scroll-mt-20">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                          {step.step}
                        </div>
                        <step.icon className="w-6 h-6 text-primary mt-2" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="font-display text-2xl font-medium mb-2 text-foreground">{step.title}</CardTitle>
                        <CardDescription className="text-lg text-muted-foreground">{step.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          {/* Jokes that die */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              Jokes That Always Die at Weddings
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              Not because they are offensive, mostly — because every guest over thirty has heard them
              at four other weddings, and the room can feel a stock joke arriving.
            </p>
            <div className="space-y-4 max-w-3xl mx-auto">
              {deadJokes.map((item) => (
                <Card key={item.joke} className="bg-card border-border/60">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-destructive mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-medium text-foreground mb-1">{item.joke}</h3>
                        <p className="text-muted-foreground leading-relaxed">{item.why}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* How far can you go */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              How Far Can You Go? Three Tests
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              Run every joke through all three. Anything that fails one of them is bachelor party
              material, not wedding material — which does not mean it is wasted.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {roastTests.map((test) => (
                <Card key={test.title} className="bg-card border-border/60">
                  <CardHeader>
                    <test.icon className="w-8 h-8 text-primary mb-2" />
                    <CardTitle className="font-display text-2xl font-medium text-foreground">
                      {test.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p>{test.body}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Worked example */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              A Funny Best Man Speech: Full Example
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              Around 340 words. Three laughs, one trait, and a turn — and note that not one line in it
              is a joke you could tell about anybody else.
            </p>
            <Card className="bg-card border-border/60 max-w-3xl mx-auto">
              <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  &quot;Good evening. I&apos;m Tom, I&apos;ve been Chris&apos;s best mate for nineteen
                  years, and I have been asked to keep this short, which is the first instruction
                  Chris has ever given anybody that I intend to follow.&quot;
                </p>
                <p>
                  &quot;Chris cannot admit he is lost. I want to be precise about this, because it is
                  not that he gets lost — everybody gets lost. It is that he refuses to concede that it
                  has happened. We once drove past the same Little Chef three times on the way to
                  Cornwall and he described it, out loud, as &apos;a chain&apos;.&quot;
                </p>
                <p>
                  &quot;He has walked us confidently into a private wedding in Prague. He has led four
                  grown men around an IKEA for fifty minutes, in the wrong direction, against the
                  arrows. And on his stag do he took us on a shortcut to a bar that was ninety seconds
                  away, and we arrived forty minutes later, at a different bar, and he said — and I
                  quote — &apos;this one&apos;s better anyway&apos;.&quot;
                </p>
                <p>
                  &quot;Here is the thing though. That same refusal to admit defeat is why, when I lost
                  my job three years ago, Chris turned up at my flat with a whiteboard. An actual
                  whiteboard. He had a plan, none of it worked, and he never once suggested we stop.
                  The man does not accept that things are hopeless, and I promise you that is a much
                  better quality in a friend than it is in a driver.&quot;
                </p>
                <p>
                  &quot;Sophie — you have married a man who will never, ever ask for directions, and
                  who will also never give up on you. On balance, I think you have done well.&quot;
                </p>
                <p>
                  &quot;Ladies and gentlemen, please raise your glasses — to Chris and Sophie.&quot;
                </p>
              </CardContent>
            </Card>
            <div className="mt-6 bg-muted p-6 rounded-lg max-w-3xl mx-auto">
              <h3 className="font-display text-xl font-medium mb-3 text-foreground">Why it works</h3>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>The opening line is a joke that also states who he is and why he is speaking.</li>
                <li>One trait carries the entire speech — nothing has to be set up twice.</li>
                <li>The Prague, IKEA and shortcut run is a rule of three, and the third breaks the pattern.</li>
                <li>Every laugh is a specific remembered detail, not a constructed punchline.</li>
                <li>The roast targets a choice — refusing to concede — never a circumstance.</li>
                <li>The pivot reuses the same trait, so the sincere turn feels earned rather than bolted on.</li>
                <li>It ends warm and steady, with the last laugh well before the toast.</li>
              </ul>
            </div>
          </section>

          {/* Connection to the tool */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Get the Structure, Then Add Your Own Jokes
            </h2>
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-6">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <Laugh className="w-10 h-10 text-primary" />
                    <span className="text-2xl text-muted-foreground">→</span>
                    <Mic className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <p className="text-lg text-foreground mb-6 text-center">
                  The jokes have to be yours. The <strong>scaffolding</strong> does not.
                </p>
                <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
                  Answer seven questions about him — including the thing he always does — and our
                  generator returns a draft with the running order, the pacing and the turn already in
                  place. Then drop your own remembered details into the slots where the laughs go.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/creator#start">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
                      Write Your Speech
                    </Button>
                  </Link>
                  <Link href="/how-to-write-a-speech">
                    <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full">
                      Read the Full Guide
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </section>

          <FaqSection items={funnyFaqs} title="Funny Best Man Speech FAQs" />

          {/* Keep reading — in-body internal links */}
          <section className="mb-16">
            <div className="bg-card border border-border/60 rounded-2xl px-6 py-8">
              <h2 className="font-display text-2xl font-medium text-foreground mb-4">Keep reading</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  Want a draft to react to? Our free{' '}
                  <Link href="/best-man-speech-generator" className="text-primary hover:underline">
                    best man speech generator
                  </Link>{' '}
                  builds one from your own answers.
                </li>
                <li>
                  The material that failed the grandmother test still has a home — see the{' '}
                  <Link href="/bachelor-party-speech" className="text-primary hover:underline">
                    bachelor party speech guide
                  </Link>
                  .
                </li>
                <li>
                  Fewer jokes, less time? Read the{' '}
                  <Link href="/short-best-man-speech" className="text-primary hover:underline">
                    short best man speech
                  </Link>{' '}
                  guide.
                </li>
                <li>
                  Speaking for a{' '}
                  <Link href="/best-man-speech-for-brother" className="text-primary hover:underline">
                    brother
                  </Link>
                  , a{' '}
                  <Link href="/best-man-speech-for-best-friend" className="text-primary hover:underline">
                    best friend
                  </Link>{' '}
                  or a{' '}
                  <Link href="/best-man-speech-for-cousin" className="text-primary hover:underline">
                    cousin
                  </Link>
                  ? Each one changes what you can joke about.
                </li>
                <li>
                  For the full process — structure, openings, delivery — read our{' '}
                  <Link href="/how-to-write-a-speech" className="text-primary hover:underline">
                    complete guide to writing a best man speech
                  </Link>
                  .
                </li>
              </ul>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center">
            <Card className="bg-primary text-primary-foreground border-primary stage-ring">
              <CardContent className="pt-8 pb-8">
                <Trophy className="w-12 h-12 mx-auto mb-4" />
                <h2 className="font-display text-3xl font-medium mb-4">Get the Laughs, Land the Ending</h2>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Answer a few questions about him and get a personalized best man speech draft in
                  minutes. Free, no signup.
                </p>
                <Link href="/creator#start">
                  <Button size="lg" variant="secondary" className="bg-background text-primary hover:bg-background/90 rounded-full">
                    Get Started for Free
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
