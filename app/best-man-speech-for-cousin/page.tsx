import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Mic, Baby, Users, Clock, Trophy, Heart, MessageSquare, Home } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/FaqSection';
import ArticleDates from '@/components/ArticleDates';
import { howToSchema, articleSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { cousinFaqs } from '@/lib/faqs';
import { contentDates } from '@/lib/content-dates';

// Title stays under ~39 chars so the "| Best Man Speech AI" template does not
// push the rendered <title> past the ~60-char SERP truncation point.
export const metadata: Metadata = {
  title: 'Best Man Speech for Your Cousin',
  description:
    'How to write a best man speech for your cousin — using the shared childhood, what to do if you are not that close, and a full worked example.',
  keywords:
    'best man speech for cousin, cousin best man speech, best man speech cousin examples, speech for my cousin wedding, can a cousin be best man',
  openGraph: {
    title: 'How to Write a Best Man Speech for Your Cousin',
    description:
      'Family history without the baggage — and an honest plan for when you are close enough to be asked but not close enough to fill four minutes.',
    type: 'article',
    url: 'https://www.bestmanspeechai.com/best-man-speech-for-cousin',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Man Speech for Your Cousin',
    description:
      'The shared childhood angle, what to do if you are not that close, and a full worked example.',
  },
  alternates: {
    canonical: 'https://www.bestmanspeechai.com/best-man-speech-for-cousin',
  },
};

const speechTips = {
  dos: [
    { text: 'Open with the shared childhood — it is the material only you have.', icon: CheckCircle },
    { text: 'Interview two people who see him every week before you write.', icon: CheckCircle },
    { text: 'Pick a family story a stranger can follow without a family tree.', icon: CheckCircle },
    { text: 'Say plainly why he asked you, if it is a nice answer.', icon: CheckCircle },
    { text: 'Run three honest minutes rather than five padded ones.', icon: CheckCircle },
  ],
  donts: [
    { text: "Don't perform a closeness the room knows you don't have.", icon: XCircle },
    { text: "Don't name relatives the other half of the room has never met.", icon: XCircle },
    { text: "Don't retell family lore everyone related to you already knows.", icon: XCircle },
    { text: "Don't drift into a speech about your family instead of him.", icon: XCircle },
    { text: "Don't reheat an old feud, even as an affectionate aside.", icon: XCircle },
  ],
};

const writingSteps = [
  {
    step: '1',
    title: 'Start Where Only You Were',
    description:
      'Cousins share the one setting nobody else in the room does: the family childhood. Christmases, the long summers, the caravan, the wedding you were both dragged to in matching outfits. It is warm material, it is safe with every generation present, and it establishes in ten seconds why you are the one holding the microphone.',
    icon: Baby,
  },
  {
    step: '2',
    title: 'Borrow the Years You Missed',
    description:
      'Most cousins see the groom a handful of times a year, which leaves a hole in the middle of the speech. Fill it properly rather than guessing: ask his partner, a housemate and a work friend for one story each. Two phone calls will give you better recent material than an evening of trying to remember.',
    icon: MessageSquare,
  },
  {
    step: '3',
    title: 'Keep the Family Lore Legible',
    description:
      'Roughly half the room is not related to you, and every unexplained name costs you their attention. Use one childhood story that stands on its own, name at most two relatives, and skip the running family joke entirely. If it needs a family tree, it needs cutting.',
    icon: Users,
  },
  {
    step: '4',
    title: 'Close on the Distance Travelled',
    description:
      'You have the one thing a friend cannot offer: a before-and-after measured in decades, from a specific childhood you both remember to the man at the top table. Name that distance in a sentence, turn to the couple, and toast them.',
    icon: Trophy,
  },
];

export default function BestManSpeechForCousinPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={howToSchema({
          name: 'How to Write a Best Man Speech for Your Cousin',
          description:
            'A four-step plan for writing a best man speech for a cousin — using the shared family childhood, sourcing recent material from people who see him weekly, keeping family references legible, and landing the toast.',
          path: '/best-man-speech-for-cousin',
          totalTime: 'PT1H',
          // Derived from writingSteps so the markup cannot drift from the page.
          steps: writingSteps.map(({ title, description }) => ({ title, description })),
        })}
      />
      <JsonLd
        data={articleSchema({
          headline: 'Best Man Speech for Your Cousin: How to Write It',
          description:
            'How to write a best man speech for your cousin — using the shared childhood, what to do if you are not that close, and a full worked example.',
          path: '/best-man-speech-for-cousin',
          datePublished: contentDates['/best-man-speech-for-cousin'].published,
          dateModified: contentDates['/best-man-speech-for-cousin'].updated,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Best Man Speech for Your Cousin', path: '/best-man-speech-for-cousin' },
        ])}
      />
      <JsonLd data={faqSchema(cousinFaqs, '/best-man-speech-for-cousin')} />

      <div className="container mx-auto px-4 py-24">
        {/* Header Section */}
        <div className="text-center mb-20">
          <Users className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6 glow-text">
            Best Man Speech for <span className="text-primary">Your Cousin</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-6">
            You have the family history a friend can never have, and often less of the recent story
            than anyone else speaking. This guide plays to the first and fixes the second.
          </p>

          {/* Front-loaded, self-contained answer — see the note on the
              how-to-write-a-speech page for why this leads. */}
          <div className="max-w-3xl mx-auto mb-6 text-left bg-card border border-border/60 rounded-2xl px-6 py-6">
            <p className="text-muted-foreground leading-relaxed">
              A best man speech for a cousin runs{' '}
              <strong className="text-foreground">three to five minutes</strong> — roughly 500 to 750
              words, the same as any best man speech. Open with the shared family childhood, because
              that is the material nobody else in the room has: the holidays, the summers, the family
              events you both endured together. Then fill the recent years honestly. Most cousins see
              the groom a few times a year, so ask his partner and one or two close friends for a story
              each rather than stretching thin memories to fit. Keep the family references to ones a
              stranger can follow — half the guests are not related to you, and unexplained names cost
              you the room. Close on the distance between the boy you remember and the man getting
              married, then toast the couple. If you are not especially close, run three tight minutes
              rather than five padded ones; nobody has ever objected to a short, warm speech.
            </p>
          </div>

          <div className="mb-8">
            <ArticleDates path="/best-man-speech-for-cousin" />
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground mb-10">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>5 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Close or distant</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <span>Warm &amp; family-safe</span>
            </div>
          </div>

          <Link href="/creator#start">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
              Write Your Cousin&apos;s Speech
            </Button>
          </Link>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">

          {/* Why a cousin's speech is its own thing */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              The Cousin&apos;s Position Is Genuinely Unusual
            </h2>
            <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed">
              <p>
                A brother gives a speech from inside the household. A best friend gives one from inside
                the adult life. You are usually somewhere neither of them can reach — family enough to
                have been at the christenings, distant enough to have missed most of his thirties.
                That combination has real advantages if you build around it.
              </p>
              <p>
                <strong className="text-foreground">You have family history without the family baggage.</strong>{' '}
                You can tell a childhood story warmly without the complications a sibling carries into
                the same material. Nothing you say about the eight-year-old version of him is going to
                land on anyone in the room as a settling of scores.
              </p>
              <p>
                <strong className="text-foreground">Half the room shares your reference points and half does not.</strong>{' '}
                This is the central technical problem of a cousin&apos;s speech. Family stories get a
                warm, knowing response from one side of the room and blank patience from the other. The
                fix is not to avoid family material — it is to tell it so a stranger enjoys it too.
              </p>
              <p>
                <strong className="text-foreground">The recent years are usually thin, and that is fixable.</strong>{' '}
                Being asked to be best man by a cousin you see twice a year is common and flattering
                and slightly terrifying. The answer is reporting, not invention: other people have the
                stories you are missing, and they will hand them over gladly if you ask.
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

          {/* Close vs not close */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              How Close Are You, Honestly?
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              Answer this before you write a word. The two situations need different speeches, and
              writing the wrong one is the most common way a cousin&apos;s speech goes flat.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card border-border/60">
                <CardHeader>
                  <Home className="w-8 h-8 text-primary mb-2" />
                  <CardTitle className="font-display text-2xl font-medium text-foreground">
                    If you grew up in each other&apos;s houses
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Write it as a brother would. You have the before-and-after, you have decades of
                    material, and your problem is selection rather than supply — pick one childhood
                    story and one adult observation and leave the rest out.
                  </p>
                  <p>
                    The trap is assuming everyone shares your fluency in the family. Cousins raised
                    close often slip into shorthand about relatives, houses and holidays that means
                    nothing to the friends filling half the room.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/60">
                <CardHeader>
                  <MessageSquare className="w-8 h-8 text-primary mb-2" />
                  <CardTitle className="font-display text-2xl font-medium text-foreground">
                    If you are family but not close
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Be a reporter. One childhood memory of your own to open, then material gathered
                    from the people who see him weekly — his partner especially, who will give you the
                    best line in the speech if you ask her a direct question.
                  </p>
                  <p>
                    The trap is padding to reach an imagined minimum length. Three minutes of true,
                    specific material is a good speech. Five minutes of warm generalities is the one
                    guests forget before the dancing starts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Worked example */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              A Best Man Speech for a Cousin: Full Example
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              Around 330 words — about two and a half minutes. Written for the harder case: cousins who
              were close as children and see each other a few times a year now.
            </p>
            <Card className="bg-card border-border/60 max-w-3xl mx-auto">
              <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  &quot;Hello everyone — I&apos;m Ben, I&apos;m Adam&apos;s cousin, and I have known
                  him longer than anyone in this room except the four people on that table.&quot;
                </p>
                <p>
                  &quot;Every summer until we were about fourteen, both our families went to the same
                  cottage in Pembrokeshire. And every year, Adam appointed himself in charge. He made
                  rotas. There was a rota for the good bedroom. He once presented our parents with a
                  written case for why the drive should be broken up differently. He was nine.&quot;
                </p>
                <p>
                  &quot;We see each other less now than we did then — that is what happens, and I am
                  not going to stand here and pretend otherwise. So before today I rang a few people
                  who do see him every week. His flatmate from Bristol told me Adam still runs the
                  house. A colleague told me he is the person everyone goes to when something has gone
                  wrong, and that he has never once made anyone feel stupid for asking.&quot;
                </p>
                <p>
                  &quot;And Emma told me that when her mum was in hospital last year, Adam made a
                  spreadsheet of who was visiting when, so nobody had to think about it. Which I have
                  to tell you is the single most Adam thing I have ever heard. He was nine, and he is
                  still doing it, and it turns out it is not bossiness at all — it is how he looks
                  after people.&quot;
                </p>
                <p>
                  &quot;Adam, the boy with the rota grew up well. Emma, you have got a good one, and I
                  suspect you already know exactly how the honeymoon is organised.&quot;
                </p>
                <p>
                  &quot;Everyone, please raise your glasses — to Adam and Emma.&quot;
                </p>
              </CardContent>
            </Card>
            <div className="mt-6 bg-muted p-6 rounded-lg max-w-3xl mx-auto">
              <h3 className="font-display text-xl font-medium mb-3 text-foreground">What makes it land</h3>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>The opening establishes the claim to the microphone in one line: length of history.</li>
                <li>The childhood story needs no family tree — a stranger follows it completely.</li>
                <li>It admits the distance openly, which buys enormous credibility for everything after.</li>
                <li>The borrowed material is credited, so the reporting reads as effort rather than absence.</li>
                <li>One childhood trait is tracked all the way to the present, giving a short speech a spine.</li>
                <li>The partner&apos;s story is the emotional peak, and it came from asking her a direct question.</li>
                <li>It ends early, warmly, and without padding.</li>
              </ul>
            </div>
          </section>

          {/* Connection to the tool */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Short on Material? Start With the Questions
            </h2>
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-6">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <MessageSquare className="w-10 h-10 text-primary" />
                    <span className="text-2xl text-muted-foreground">→</span>
                    <Mic className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <p className="text-lg text-foreground mb-6 text-center">
                  The questions are the useful part when you are{' '}
                  <strong>working from a thinner deck</strong>.
                </p>
                <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
                  Our generator asks the seven things a speechwriter would ask before writing anything,
                  which doubles as a checklist of what to go and find out. Answer what you know, gather
                  the rest from the people who see him weekly, and get a structured draft at the right
                  length.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/creator#start">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
                      Write Your Cousin&apos;s Speech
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

          <FaqSection items={cousinFaqs} title="Cousin Best Man Speech FAQs" />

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
                  Not much recent material? A{' '}
                  <Link href="/short-best-man-speech" className="text-primary hover:underline">
                    short best man speech
                  </Link>{' '}
                  is usually the right answer.
                </li>
                <li>
                  Speaking for a sibling or a friend instead? See the guides for a{' '}
                  <Link href="/best-man-speech-for-brother" className="text-primary hover:underline">
                    brother
                  </Link>{' '}
                  and a{' '}
                  <Link href="/best-man-speech-for-best-friend" className="text-primary hover:underline">
                    best friend
                  </Link>
                  .
                </li>
                <li>
                  For the full process — structure, openings, delivery — read our{' '}
                  <Link href="/how-to-write-a-speech" className="text-primary hover:underline">
                    complete guide to writing a best man speech
                  </Link>
                  .
                </li>
                <li>
                  Short on time? Our{' '}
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
                <h2 className="font-display text-3xl font-medium mb-4">He Asked You for a Reason</h2>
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
