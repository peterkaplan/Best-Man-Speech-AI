import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, PenSquare, Download, Clock, Lock, Wand2, MessageSquare } from 'lucide-react';
import FormPage from '@/components/form/FormPage';
import { ScrollProvider } from '@/components/form/ScrollContext';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/FaqSection';
import { softwareApplicationSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { generatorFaqs } from '@/lib/faqs';

// H1 and title both carry the exact head term. Title stays under ~39 chars so
// the "| Best Man Speech AI" template does not push it past SERP truncation.
export const metadata: Metadata = {
  title: 'Best Man Speech Generator (Free)',
  description:
    'Free best man speech generator. Answer 7 questions about the groom and get a personalized speech in under a minute. No signup, no email, PDF download included.',
  keywords:
    'best man speech generator, free best man speech generator, ai best man speech generator, best man speech maker, best man speech writer, generate a best man speech',
  openGraph: {
    title: 'Free Best Man Speech Generator',
    description:
      'Answer 7 questions about the groom, get a personalized best man speech in under a minute. Free, no signup, PDF included.',
    type: 'website',
    url: 'https://www.bestmanspeechai.com/best-man-speech-generator',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Best Man Speech Generator',
    description:
      'Answer 7 questions about the groom, get a personalized best man speech in under a minute. Free, no signup.',
  },
  alternates: {
    canonical: 'https://www.bestmanspeechai.com/best-man-speech-generator',
  },
};

const steps = [
  {
    step: '1',
    title: 'Answer 7 Questions About the Groom',
    description:
      'Who he is, how you met, how long you have known him, what he is actually like, and one moment with him you still bring up. Plain questions — no writing required, and you can skip any of them.',
    icon: MessageSquare,
  },
  {
    step: '2',
    title: 'The Generator Writes Your Draft',
    description:
      'Your answers are built into a full speech with an opening, your stories in the right order, a turn toward the couple, and a closing toast. It takes under a minute.',
    icon: Wand2,
  },
  {
    step: '3',
    title: 'Download It and Make It Yours',
    description:
      'Read it out loud, change anything that does not sound like how you talk, and take the PDF with you. The draft is a starting point, not a script you are stuck with.',
    icon: Download,
  },
];

const features = [
  {
    title: 'Built from your stories, not templates',
    description:
      'The generator writes around the specifics you give it — his name, his habits, the moment you described. It is not filling blanks in a stock speech, which is why the output does not read like one.',
    icon: PenSquare,
  },
  {
    title: 'Free, with no account',
    description:
      'No signup, no email, no card. It was $4.99 and it is currently free. Answer the questions and the speech is generated straight away.',
    icon: Lock,
  },
  {
    title: 'The right length, automatically',
    description:
      'Output lands in the 500–750 word range — three to five minutes spoken. The most common mistake best men make is running long, and this removes the decision.',
    icon: Clock,
  },
  {
    title: 'A PDF you can hold',
    description:
      'Download the finished speech as a PDF. Printed notes look far better at the top table than a phone, and they will not die halfway through.',
    icon: Download,
  },
];

const formQuestions = [
  "What's the name of the groom?",
  "What's the name of the groom's partner?",
  'What is your name?',
  'How long have you known him?',
  'How did you and the groom meet?',
  "What are the groom's best qualities?",
  'Tell us about a moment with him you still bring up',
];

export default function BestManSpeechGeneratorPage(): JSX.Element {
  return (
    <ScrollProvider>
      <JsonLd data={softwareApplicationSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Best Man Speech Generator', path: '/best-man-speech-generator' },
        ])}
      />
      <JsonLd data={faqSchema(generatorFaqs, '/best-man-speech-generator')} />

      <div className="min-h-screen bg-background">
        {/* Hero */}
        <div className="container mx-auto px-4 pt-24 pb-6">
          <div className="text-center max-w-4xl mx-auto">
            <Sparkles className="w-14 h-14 text-primary mx-auto mb-6" />
            <h1 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6 glow-text">
              Best Man Speech <span className="text-primary">Generator</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Answer seven questions about the groom. Get a personalized best man speech in under a
              minute. Free, no signup.
            </p>

            {/* Front-loaded, self-contained answer — the pattern used across the
                guide pages, for passage extraction by AI search surfaces. */}
            <div className="max-w-3xl mx-auto mb-8 text-left bg-card border border-border/60 rounded-2xl px-6 py-6">
              <p className="text-muted-foreground leading-relaxed">
                This best man speech generator turns your own stories about the groom into a finished
                speech draft. You answer{' '}
                <strong className="text-foreground">seven short questions</strong> — his name, his
                partner&apos;s name, how long you have known him, how you met, what he is like, and one
                moment with him you still bring up — and it returns a structured speech with an opening,
                your stories, a turn toward the couple, and a closing toast. Output runs{' '}
                <strong className="text-foreground">500 to 750 words</strong>, which is three to five
                minutes spoken, the standard best man speech length. It is free, requires no account or
                email, takes about five minutes end to end, and includes a PDF download. The speech is
                written from your specifics rather than a template, so treat it as a strong first draft
                and change any phrasing that does not sound like how you actually talk.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>No signup or email</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>About 5 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span>PDF download</span>
              </div>
            </div>
          </div>
        </div>

        {/* The generator itself */}
        <section id="start" className="scroll-mt-20">
          <h2 className="sr-only">Start the best man speech generator</h2>
          <FormPage />
        </section>

        <div className="container mx-auto px-4 pb-24">
          <div className="max-w-5xl mx-auto">

            {/* How it works */}
            <section className="mb-16">
              <h2 className="font-display text-3xl font-medium text-center text-foreground mb-12">
                How the Best Man Speech Generator Works
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {steps.map((step) => (
                  <Card key={step.step} className="bg-card border-border/60 hover:border-primary/40 transition-colors">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                          {step.step}
                        </div>
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="font-display text-xl font-medium text-foreground">
                        {step.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground pt-2">
                        {step.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>

            {/* What the generator asks */}
            <section className="mb-16">
              <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
                What the Generator Asks You
              </h2>
              <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
                Seven core questions, plus an optional bonus round if you want to add more. Every one of
                them is skippable, and none of them ask you to write anything long.
              </p>
              <Card className="bg-card border-border/60 max-w-3xl mx-auto">
                <CardContent className="pt-6">
                  <ol className="space-y-3 text-muted-foreground list-decimal list-inside">
                    {formQuestions.map((q, i) => (
                      <li key={i} className="leading-relaxed">{q}</li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mt-6">
                The last one is the question people get stuck on, and it is also the one that does the
                most work. If nothing comes to mind, the form offers prompts — a trip, a bad decision, a
                time he showed up for you.
              </p>
            </section>

            {/* Why it works */}
            <section className="mb-16">
              <h2 className="font-display text-3xl font-medium text-center text-foreground mb-12">
                What You Get
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature) => (
                  <Card key={feature.title} className="bg-card border-border/60">
                    <CardHeader>
                      <feature.icon className="w-8 h-8 text-primary mb-3" />
                      <CardTitle className="font-display text-xl font-medium text-foreground">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground pt-2 leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>

            {/* Generator vs ChatGPT */}
            <section className="mb-16">
              <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
                Why Not Just Use ChatGPT?
              </h2>
              <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  You can, and if you already know exactly what you want to say it will do a reasonable
                  job. The difference is the questions.
                </p>
                <p>
                  Asked to write a best man speech from a blank prompt, a general chatbot has nothing to
                  work with, so it produces the average of every best man speech ever written —
                  &quot;when I first met John, I knew we would be friends for life&quot;. The problem was
                  never the writing. It was that nobody told it anything specific.
                </p>
                <p>
                  This generator is a structured interview first and a writer second. It asks the
                  questions a speechwriter would ask, in the order that gets useful answers, and it pushes
                  on the one that matters — the moment you still bring up. Then it writes around what you
                  gave it. Same underlying model, far better input.
                </p>
                <p>
                  It also enforces the things people get wrong unprompted: length, running order, ending
                  on a toast rather than a joke, and giving the groom&apos;s partner real presence instead
                  of one polite sentence.
                </p>
              </div>
            </section>

            {/* Example output */}
            <section className="mb-16">
              <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
                An Example of What It Generates
              </h2>
              <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
                An extract from a generated draft — the opening and the toast. The stories are whatever
                you put in; the structure around them is what the generator supplies.
              </p>
              <Card className="bg-card border-border/60 max-w-3xl mx-auto">
                <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    &quot;Good evening, everyone. For those who don&apos;t know me, I&apos;m Tom — I&apos;ve
                    had the job of being James&apos;s best friend since a geography field trip in 2009,
                    which is longer than most of the marriages he&apos;s made jokes about tonight.&quot;
                  </p>
                  <p>
                    &quot;James is the most stubbornly reliable person I know. When my car died outside
                    Bristol at one in the morning, he drove ninety minutes to get me, said nothing about
                    it the entire way back, and then brought it up at every single opportunity for the
                    next four years.&quot;
                  </p>
                  <p className="text-sm italic text-muted-foreground/70">
                    [ … your stories, the turn toward the couple … ]
                  </p>
                  <p>
                    &quot;What I&apos;ll say about Anna is this. I&apos;ve watched James become steadier
                    and considerably less certain that he&apos;s right about everything, and both of those
                    things started around the time he met her. She is very good for him, and he knows
                    it.&quot;
                  </p>
                  <p>
                    &quot;So please, everyone, raise your glasses. To James and Anna.&quot;
                  </p>
                </CardContent>
              </Card>
            </section>

            <FaqSection items={generatorFaqs} title="Best Man Speech Generator FAQs" />

            {/* Keep reading — in-body internal links */}
            <section className="mb-16">
              <div className="bg-card border border-border/60 rounded-2xl px-6 py-8">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Want to write it yourself instead?
                </h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>
                    Our{' '}
                    <Link href="/how-to-write-a-speech" className="text-primary hover:underline">
                      complete guide to writing a best man speech
                    </Link>{' '}
                    covers the full process — structure, openings, stories, and delivery.
                  </li>
                  <li>
                    The{' '}
                    <Link href="/tips" className="text-primary hover:underline">
                      best man speech tips
                    </Link>{' '}
                    page is the do&apos;s, don&apos;ts, and timings in one place.
                  </li>
                  <li>
                    Speaking for your brother? See{' '}
                    <Link href="/best-man-speech-for-brother" className="text-primary hover:underline">
                      how to write a best man speech for your brother
                    </Link>
                    .
                  </li>
                  <li>
                    Also toasting at the stag do? Read the{' '}
                    <Link href="/bachelor-party-speech" className="text-primary hover:underline">
                      bachelor party speech guide
                    </Link>
                    .
                  </li>
                  <li>
                    Two grooms? See our{' '}
                    <Link href="/twogrooms" className="text-primary hover:underline">
                      guide to speeches at two-groom weddings
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </section>

            {/* Final CTA */}
            <section className="text-center">
              <Card className="bg-primary text-primary-foreground border-primary stage-ring">
                <CardContent className="pt-8 pb-8">
                  <Sparkles className="w-12 h-12 mx-auto mb-4" />
                  <h2 className="font-display text-3xl font-medium mb-4">
                    Your Speech Is Seven Questions Away
                  </h2>
                  <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                    Free, no signup, PDF included. Most people finish in about five minutes.
                  </p>
                  <Link href="#start">
                    <Button size="lg" variant="secondary" className="bg-background text-primary hover:bg-background/90 rounded-full">
                      Start the Generator
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </ScrollProvider>
  );
}
