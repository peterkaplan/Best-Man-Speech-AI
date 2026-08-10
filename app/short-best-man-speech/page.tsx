import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Mic, Target, Clock, Trophy, Timer, Scissors, Zap, Heart } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/FaqSection';
import ArticleDates from '@/components/ArticleDates';
import { howToSchema, articleSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { shortSpeechFaqs } from '@/lib/faqs';
import { contentDates } from '@/lib/content-dates';

// Title stays under ~39 chars so the "| Best Man Speech AI" template does not
// push the rendered <title> past the ~60-char SERP truncation point.
export const metadata: Metadata = {
  title: 'How to Write a Short Best Man Speech',
  description:
    'How to write a short best man speech — word counts by length, what to cut and in what order, and a full 90-second example that still lands.',
  keywords:
    'short best man speech, short best man speech examples, 2 minute best man speech, brief best man speech, quick best man speech, best man speech word count',
  openGraph: {
    title: 'How to Write a Short Best Man Speech',
    description:
      'Two minutes, one story, a proper toast. Word counts by length, the cut list in order, and a worked 90-second example.',
    type: 'article',
    url: 'https://www.bestmanspeechai.com/short-best-man-speech',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Write a Short Best Man Speech',
    description:
      'Word counts by length, what to cut and in what order, and a full 90-second example.',
  },
  alternates: {
    canonical: 'https://www.bestmanspeechai.com/short-best-man-speech',
  },
};

const speechTips = {
  dos: [
    { text: 'Choose one story and commit the whole speech to it.', icon: CheckCircle },
    { text: 'Start at the story — skip the warm-up entirely.', icon: CheckCircle },
    { text: 'Keep the concrete details; they are what make it land.', icon: CheckCircle },
    { text: 'Time it out loud at roughly 130 words a minute.', icon: CheckCircle },
    { text: 'Give the toast its full moment, however short the rest is.', icon: CheckCircle },
  ],
  donts: [
    { text: "Don't open by apologising for being nervous or brief.", icon: XCircle },
    { text: "Don't deliver thank-yous that belong to the groom or the hosts.", icon: XCircle },
    { text: "Don't keep a second story 'just in case'. It is why you ran long.", icon: XCircle },
    { text: "Don't swap details for adjectives to save words. Cut whole beats instead.", icon: XCircle },
    { text: "Don't rush the delivery to fit. Cut the text, not the pauses.", icon: XCircle },
  ],
};

const writingSteps = [
  {
    step: '1',
    title: 'Pick One Story and Kill the Rest',
    description:
      'Short speeches are not summarised long speeches. Choose the single story that shows who he is, and delete the others without keeping a trimmed version of any of them. Two stories at half length is the most common short-speech failure — neither gets the detail it needs to land.',
    icon: Target,
  },
  {
    step: '2',
    title: 'Delete the Throat-Clearing',
    description:
      'The apology, the joke about how nervous you are, the thank-yous that belong to the groom, the "for those of you who don\'t know me" preamble that runs four sentences. That is thirty to forty seconds of most drafts and none of it is why anyone is listening. One line to say who you are, then straight in.',
    icon: Scissors,
  },
  {
    step: '3',
    title: 'Compress the Setup, Keep the Detail',
    description:
      'The instinct when cutting is to strip specifics and keep structure, which produces a short speech nobody remembers. Do the opposite. Cut the context down to a single sentence, then protect the two or three concrete details — the actual object, the actual thing he said — because those are the only lines that will land.',
    icon: Zap,
  },
  {
    step: '4',
    title: 'Land the Toast Without Hurrying',
    description:
      'A short speech ends the same way a long one does: turn to the couple, say one thing you genuinely believe about them, raise your glass, and name them both clearly. Do not sprint the last ten seconds because the rest was quick. The toast is the part the room participates in.',
    icon: Trophy,
  },
];

const lengths = [
  {
    time: '1 minute',
    words: '~130 words',
    shape: 'One line of introduction, one image of him, the toast. This is a toast rather than a speech — right for a small wedding, a second speaker, or a groom who asked you to keep it tiny.',
  },
  {
    time: '2 minutes',
    words: '~260 words',
    shape: 'Introduction, one story with two real details, one sentence turning to the couple, the toast. This is the sweet spot for a short speech and it is a genuinely good speech, not a compromise.',
  },
  {
    time: '3 minutes',
    words: '~390 words',
    shape: 'The same shape with room for a second laugh and a proper sincere beat before the toast. At this length you are no longer writing a short speech — you are writing a normal one that respects the room.',
  },
];

const cutList = [
  'The apology for being nervous, and the joke about how you are not a public speaker.',
  'Thank-yous that belong to the groom or whoever is hosting — they have already been said.',
  'The second story. Then the third. Keep the best one, not the first one you thought of.',
  'Any joke that needs more than two sentences of setup to work.',
  'Names and references the room does not know, and the sentences spent explaining them.',
  'Adjectives standing in for detail. "He is incredibly generous" costs a line and proves nothing.',
  'The wind-up before the toast: "so if you could all please now be upstanding, and join me in..."',
];

export default function ShortBestManSpeechPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={howToSchema({
          name: 'How to Write a Short Best Man Speech',
          description:
            'A four-step plan for writing a short best man speech — committing to one story, cutting the throat-clearing, compressing setup while protecting concrete detail, and landing the toast.',
          path: '/short-best-man-speech',
          totalTime: 'PT30M',
          // Derived from writingSteps so the markup cannot drift from the page.
          steps: writingSteps.map(({ title, description }) => ({ title, description })),
        })}
      />
      <JsonLd
        data={articleSchema({
          headline: 'How to Write a Short Best Man Speech That Still Lands',
          description:
            'How to write a short best man speech — word counts by length, what to cut and in what order, and a full 90-second example that still lands.',
          path: '/short-best-man-speech',
          datePublished: contentDates['/short-best-man-speech'].published,
          dateModified: contentDates['/short-best-man-speech'].updated,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Short Best Man Speech', path: '/short-best-man-speech' },
        ])}
      />
      <JsonLd data={faqSchema(shortSpeechFaqs, '/short-best-man-speech')} />

      <div className="container mx-auto px-4 py-24">
        {/* Header Section */}
        <div className="text-center mb-20">
          <Timer className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6 glow-text">
            How to Write a <span className="text-primary">Short Best Man Speech</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-6">
            Nobody in the history of weddings has complained that the best man finished early. Short is
            not a compromise — it is usually the better speech.
          </p>

          {/* Front-loaded, self-contained answer — see the note on the
              how-to-write-a-speech page for why this leads. */}
          <div className="max-w-3xl mx-auto mb-6 text-left bg-card border border-border/60 rounded-2xl px-6 py-6">
            <p className="text-muted-foreground leading-relaxed">
              A short best man speech runs{' '}
              <strong className="text-foreground">one to three minutes — roughly 130 to 390 words</strong>,
              at the 130-words-a-minute pace real spoken delivery runs at once you allow for pauses and
              laughs. The structure is one line of introduction, one story, one sentence turning to the
              couple, and the toast. The critical rule is that a short speech is not a summarised long
              speech: pick a single story and delete the others entirely rather than trimming all of
              them, because two stories at half length is how short speeches fail. Cut the apology for
              being nervous, the thank-yous that belong to the groom, and any joke needing more than two
              sentences of setup — that alone usually saves forty seconds. When you cut, protect the
              concrete details and compress the context instead; the specifics are the only lines that
              land. Keep the toast at full length whatever else goes.
            </p>
          </div>

          <div className="mb-8">
            <ArticleDates path="/short-best-man-speech" />
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground mb-10">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>5 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <Timer className="w-5 h-5" />
              <span>1–3 minute speech</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <span>One story, one toast</span>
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

          {/* Why short wins */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Why Short Usually Wins
            </h2>
            <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed">
              <p>
                By the time you stand up, the room has been sitting for two hours and has already heard
                at least one other speech. Attention is a resource you are borrowing, and the best man
                is very often borrowing the last of it.
              </p>
              <p>
                <strong className="text-foreground">Length reads as under-preparation, not effort.</strong>{' '}
                A rambling speech looks like a first draft being delivered live. A tight one is
                obviously the product of decisions. Guests cannot see how long you worked on it — they
                can only see whether you chose.
              </p>
              <p>
                <strong className="text-foreground">Every extra minute increases the risk.</strong>{' '}
                More jokes means more jokes that can miss. More stories means more chances to lose the
                room, hit a reference nobody follows, or wander somewhere you did not plan to go. Short
                speeches fail far less often, and they fail far less badly.
              </p>
              <p>
                <strong className="text-foreground">Specificity is what signals care.</strong>{' '}
                One vivid, clearly-chosen story proves you thought hard about him. Four minutes of
                general warmth proves nothing at all, and it is what people politely forget on the way
                to the bar.
              </p>
            </div>
          </section>

          {/* Length reference */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              How Many Words Is a Short Speech?
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              Spoken delivery runs at about 130 words a minute once you account for pauses and laughs —
              considerably slower than most people read aloud when practising alone.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {lengths.map((item) => (
                <Card key={item.time} className="bg-card border-border/60">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl font-medium text-foreground">
                      {item.time}
                    </CardTitle>
                    <CardDescription className="text-primary text-lg font-medium">
                      {item.words}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p>{item.shape}</p>
                  </CardContent>
                </Card>
              ))}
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

          {/* The cut list */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              The Cut List, in Order
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              Work down this list until you hit your target length. Almost every five-minute draft gets
              under three without losing a single thing anyone came to hear.
            </p>
            <Card className="bg-card border-border/60 max-w-3xl mx-auto">
              <CardContent className="pt-6">
                <ol className="space-y-4">
                  {cutList.map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="w-8 h-8 bg-primary/15 text-primary rounded-full flex items-center justify-center font-medium flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground leading-relaxed pt-1">{item}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </section>

          {/* Worked example */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              A Short Best Man Speech: Full Example
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              195 words — about ninety seconds out loud. One introduction line, one story, one turn, one
              toast, and nothing else at all.
            </p>
            <Card className="bg-card border-border/60 max-w-3xl mx-auto">
              <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  &quot;I&apos;m Alex, I&apos;ve known Dan since we were seven, and I&apos;ve been told
                  I have three minutes, so I&apos;m going to use one and a half of them.&quot;
                </p>
                <p>
                  &quot;When we were nineteen, Dan drove me to the airport at four in the morning for a
                  flight I ended up missing. He didn&apos;t say a word about it. He bought two coffees,
                  sat with me in the car park until the next desk opened, and drove me back the
                  following night to do it all again.&quot;
                </p>
                <p>
                  &quot;He has been doing versions of that for twenty-four years. Dan is the person who
                  turns up, does not make it a story, and never mentions it afterwards. If you know him
                  at all, you have almost certainly been on the receiving end of it and never properly
                  thanked him either.&quot;
                </p>
                <p>
                  &quot;Priya — you already know this about him. I noticed it the first evening I met
                  you, because you were the first person I&apos;d ever seen thank him for it out
                  loud.&quot;
                </p>
                <p>
                  &quot;Please raise your glasses. To Dan and Priya.&quot;
                </p>
              </CardContent>
            </Card>
            <div className="mt-6 bg-muted p-6 rounded-lg max-w-3xl mx-auto">
              <h3 className="font-display text-xl font-medium mb-3 text-foreground">What makes it work at this length</h3>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>The introduction is one line and doubles as a joke about brevity.</li>
                <li>There is exactly one story, and it keeps its details — the coffees, the car park, the second attempt.</li>
                <li>No context is spent explaining who anyone is or why they were travelling.</li>
                <li>The trait is named in a single sentence rather than demonstrated three times.</li>
                <li>The line about the partner is an observation, so it earns its place in a tight speech.</li>
                <li>The toast is unhurried and unadorned — no wind-up, no throat-clearing.</li>
                <li>Nothing is summarised. Everything that survived the cut is at full strength.</li>
              </ul>
            </div>
          </section>

          {/* Connection to the tool */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Let the Tool Hold the Length
            </h2>
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-6">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <Scissors className="w-10 h-10 text-primary" />
                    <span className="text-2xl text-muted-foreground">→</span>
                    <Mic className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <p className="text-lg text-foreground mb-6 text-center">
                  Running long is the most common mistake best men make — so the generator{' '}
                  <strong>holds the length for you</strong>.
                </p>
                <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
                  Answer seven questions about him and get a structured draft that already fits the
                  time, with the running order and the toast in place. Then cut it further if you want
                  ninety seconds — it is far easier to trim a draft than to write short from nothing.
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

          <FaqSection items={shortSpeechFaqs} title="Short Best Man Speech FAQs" />

          {/* Keep reading — in-body internal links */}
          <section className="mb-16">
            <div className="bg-card border border-border/60 rounded-2xl px-6 py-8">
              <h2 className="font-display text-2xl font-medium text-foreground mb-4">Keep reading</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  Want a draft to cut down? Our free{' '}
                  <Link href="/best-man-speech-generator" className="text-primary hover:underline">
                    best man speech generator
                  </Link>{' '}
                  builds one from your own answers.
                </li>
                <li>
                  Need the laughs to land in less time? Read{' '}
                  <Link href="/funny-best-man-speech" className="text-primary hover:underline">
                    how to write a funny best man speech
                  </Link>
                  .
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
                  ? Each guide has its own worked example.
                </li>
                <li>
                  For the full process — structure, openings, delivery — read our{' '}
                  <Link href="/how-to-write-a-speech" className="text-primary hover:underline">
                    complete guide to writing a best man speech
                  </Link>
                  .
                </li>
                <li>
                  Short on time yourself? Our{' '}
                  <Link href="/tips" className="text-primary hover:underline">
                    best man speech tips
                  </Link>{' '}
                  are the do&apos;s, don&apos;ts, and timings in one page.
                </li>
              </ul>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center">
            <Card className="bg-primary text-primary-foreground border-primary stage-ring">
              <CardContent className="pt-8 pb-8">
                <Trophy className="w-12 h-12 mx-auto mb-4" />
                <h2 className="font-display text-3xl font-medium mb-4">Say Less, Land Harder</h2>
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
