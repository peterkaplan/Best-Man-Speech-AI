import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Mic, Star, Users, Clock, Trophy, Heart, Handshake, GraduationCap, Baby, Briefcase } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/FaqSection';
import ArticleDates from '@/components/ArticleDates';
import { howToSchema, articleSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { bestFriendFaqs } from '@/lib/faqs';
import { contentDates } from '@/lib/content-dates';

// Title stays under ~39 chars so the "| Best Man Speech AI" template does not
// push the rendered <title> past the ~60-char SERP truncation point.
export const metadata: Metadata = {
  title: 'Best Man Speech for Your Best Friend',
  description:
    'How to write a best man speech for your best friend — choosing one story out of twenty years, translating inside jokes, and a full worked example.',
  keywords:
    'best man speech for best friend, best friend best man speech, best man speech for a friend, speech for my best friend wedding, best man speech examples best friend',
  openGraph: {
    title: 'How to Write a Best Man Speech for Your Best Friend',
    description:
      'Twenty years of material, four minutes to use it. How to choose the one story, translate the inside jokes, and say the sincere thing without flinching.',
    type: 'article',
    url: 'https://www.bestmanspeechai.com/best-man-speech-for-best-friend',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Man Speech for Your Best Friend',
    description:
      'How to pick one story out of twenty years, and say the thing you have never said out loud.',
  },
  alternates: {
    canonical: 'https://www.bestmanspeechai.com/best-man-speech-for-best-friend',
  },
};

const speechTips = {
  dos: [
    { text: 'Pick one era of the friendship and stay in it.', icon: CheckCircle },
    { text: 'Translate any reference the whole room cannot follow.', icon: CheckCircle },
    { text: 'Say out loud what the friendship has actually meant to you.', icon: CheckCircle },
    { text: 'Name the moment you noticed his partner had changed him.', icon: CheckCircle },
    { text: 'Choose a story that shows a trait, not just an incident.', icon: CheckCircle },
  ],
  donts: [
    { text: "Don't deliver a highlights reel of five half-told stories.", icon: XCircle },
    { text: "Don't tell a story that needs four sentences of setup.", icon: XCircle },
    { text: "Don't mention an ex, ever, however funny it was at the time.", icon: XCircle },
    { text: "Don't hide behind jokes for the entire speech.", icon: XCircle },
    { text: "Don't fake a closeness the room can tell you no longer have.", icon: XCircle },
  ],
};

const writingSteps = [
  {
    step: '1',
    title: 'Pick the Era, Not the Anthology',
    description:
      'You have too much history, and the instinct is to cover all of it. Resist it. Choose the single period when he became recognisably the man standing there — the shared house, the first job, the year everything went wrong — and live inside it. One era told in detail beats a decade summarised.',
    icon: Star,
  },
  {
    step: '2',
    title: 'Find the Trait Underneath the Story',
    description:
      'An anecdote is what happened once. A trait is what he does every time, and a trait can carry both a laugh and a sincere turn later in the speech. Before you write anything, finish this sentence: he has never once been able to... Whatever follows is the spine of your speech.',
    icon: Users,
  },
  {
    step: '3',
    title: 'Translate the Inside Jokes',
    description:
      'The fastest way to lose a wedding room is a reference that lands for six people. If something genuinely matters, spend one line letting everyone in on it — the setup is usually funnier than the punchline anyway. If it cannot survive that translation, it belongs in the bachelor party toast instead.',
    icon: Mic,
  },
  {
    step: '4',
    title: 'Say the Thing You Have Never Said',
    description:
      'Best friends joke constantly and rarely state the obvious. That gap is your best material and almost nobody uses it. One specific, concrete sentence about what he has meant to you, placed just before the toast, will be the line his family repeats to you at the bar afterwards.',
    icon: Trophy,
  },
];

const friendTypes = [
  {
    title: 'The childhood friend',
    icon: Baby,
    body: [
      'Your advantage is the same one a brother has: you knew him before he was finished. Nobody else can describe the eleven-year-old version, and the distance between that boy and the man at the top table is a story that writes itself.',
      'The trap is nostalgia without a point. A childhood story has to earn its place by showing something still true about him today — otherwise it is just a slideshow, and the room politely waits it out.',
    ],
  },
  {
    title: 'The university friend',
    icon: GraduationCap,
    body: [
      'You met him at the exact moment he was choosing who to be, which makes this the richest period for material. You also have the most unusable stories of anyone in the room, and you know it.',
      'The trap is assuming the good ones are the wild ones. The best university story is usually the quiet one — the night he talked you through something, the thing he was serious about when nobody was watching.',
    ],
  },
  {
    title: 'The friend from work or later',
    icon: Briefcase,
    body: [
      'You know the adult, which sounds like a weakness and is not. You have seen him under pressure, and you can say how he behaves when things are difficult — something no childhood friend can speak to at all.',
      'The trap is the office anecdote. Nobody at a wedding can follow a story that requires knowing your industry. Keep the setting, lose the jargon, and lead with what it revealed about him.',
    ],
  },
];

export default function BestManSpeechForBestFriendPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={howToSchema({
          name: 'How to Write a Best Man Speech for Your Best Friend',
          description:
            'A four-step plan for writing a best man speech for a best friend — choosing one era of the friendship, finding the trait underneath the story, translating inside jokes, and landing the sincere turn.',
          path: '/best-man-speech-for-best-friend',
          totalTime: 'PT1H',
          // Derived from writingSteps so the markup cannot drift from the page.
          steps: writingSteps.map(({ title, description }) => ({ title, description })),
        })}
      />
      <JsonLd
        data={articleSchema({
          headline: 'Best Man Speech for Your Best Friend: How to Write It',
          description:
            'How to write a best man speech for your best friend — choosing one story out of twenty years, translating inside jokes, and a full worked example.',
          path: '/best-man-speech-for-best-friend',
          datePublished: contentDates['/best-man-speech-for-best-friend'].published,
          dateModified: contentDates['/best-man-speech-for-best-friend'].updated,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Best Man Speech for Your Best Friend', path: '/best-man-speech-for-best-friend' },
        ])}
      />
      <JsonLd data={faqSchema(bestFriendFaqs, '/best-man-speech-for-best-friend')} />

      <div className="container mx-auto px-4 py-24">
        {/* Header Section */}
        <div className="text-center mb-20">
          <Handshake className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6 glow-text">
            Best Man Speech for <span className="text-primary">Your Best Friend</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-6">
            Twenty years of material and four minutes to use it. Almost every problem with a best
            friend&apos;s speech is a choosing problem, not a writing one.
          </p>

          {/* Front-loaded, self-contained answer — see the note on the
              how-to-write-a-speech page for why this leads. */}
          <div className="max-w-3xl mx-auto mb-6 text-left bg-card border border-border/60 rounded-2xl px-6 py-6">
            <p className="text-muted-foreground leading-relaxed">
              A best man speech for a best friend runs{' '}
              <strong className="text-foreground">three to five minutes</strong> — roughly 500 to 750
              words. The hard part is selection, not writing: you have more stories than anyone else
              speaking and no natural structure to hang them on. Pick a single era of the friendship
              rather than summarising all of it, and choose a story that reveals a trait he still has
              today, so the same material can carry both the laugh and the sincere turn. Translate any
              reference the whole room cannot follow, or cut it — an inside joke that lands for six
              people and confuses ninety is the most common way these speeches fail. Then say the thing
              best friends never say out loud: one specific sentence about what he has meant to you,
              placed just before you turn to the couple and toast them.
            </p>
          </div>

          <div className="mb-8">
            <ArticleDates path="/best-man-speech-for-best-friend" />
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground mb-10">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>6 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Childhood, uni or work</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <span>Funny &amp; heartfelt</span>
            </div>
          </div>

          <Link href="/creator#start">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
              Write Your Best Friend&apos;s Speech
            </Button>
          </Link>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">

          {/* Why the best friend speech is hard */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Why This Is the Hardest Speech to Write
            </h2>
            <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed">
              <p>
                A brother has a built-in structure — before and after, watched him grow up. A colleague
                has a narrow, manageable slice. You have neither. You have an enormous unsorted archive
                and an audience expecting the best speech of the day, because you are the one who is
                supposed to know him best.
              </p>
              <p>
                <strong className="text-foreground">Your problem is selection, not material.</strong>{' '}
                Most best men worry about having enough to say. You will write four minutes without
                trying and then discover it is a list. The speeches that fail here are almost never
                short — they are five stories deep and nothing lands, because none of them got the sixty
                seconds they needed.
              </p>
              <p>
                <strong className="text-foreground">Half your best material is unusable.</strong>{' '}
                The stories that define the friendship are frequently the ones his grandmother cannot
                hear. This feels like a devastating constraint and is actually a useful filter: it
                pushes you off the obvious anecdotes and onto the ones that say something.
              </p>
              <p>
                <strong className="text-foreground">You are fluent in a language most of the room does not speak.</strong>{' '}
                Years of shorthand, nicknames and references that need no explanation between you two
                need a great deal of explanation to everyone else. Every untranslated reference costs
                you the room a little, and they add up faster than you expect.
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

          {/* How you met changes the angle */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              Where the Friendship Started Changes the Angle
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              The four steps are the same either way. What differs is the material you are naturally
              sitting on — and which trap you are most likely to walk into.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {friendTypes.map((type) => (
                <Card key={type.title} className="bg-card border-border/60">
                  <CardHeader>
                    <type.icon className="w-8 h-8 text-primary mb-2" />
                    <CardTitle className="font-display text-2xl font-medium text-foreground">
                      {type.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                    {type.body.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Worked example */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              A Best Man Speech for a Best Friend: Full Example
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              Around 350 words — just under three minutes out loud. One era, one trait, one turn, one
              toast. Notice how little of the friendship it actually covers.
            </p>
            <Card className="bg-card border-border/60 max-w-3xl mx-auto">
              <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  &quot;Evening, everyone. I&apos;m Sam. I met Josh in the first week of university,
                  because he knocked on my door to ask if I had a saucepan, and then kept the
                  saucepan.&quot;
                </p>
                <p>
                  &quot;I want to tell you about our second year, when the four of us lived in a house
                  on Norfolk Street with a boiler that worked for about eleven days total. Josh
                  didn&apos;t call a plumber. Josh bought a book about boilers. He read the book, he
                  took the front off the boiler, and he stood there for a whole afternoon with a torch
                  in his mouth, absolutely refusing to accept that this was beyond him.&quot;
                </p>
                <p>
                  &quot;It was beyond him. We were cold until April. But that is Josh — he has never
                  once in twelve years been able to walk past a problem and let somebody else solve it.
                  I have been on the receiving end of that more times than he knows. When my dad was
                  ill in 2021, Josh drove three and a half hours on a Tuesday, said almost nothing, sat
                  in the kitchen with me, and drove back. He never brought it up again.&quot;
                </p>
                <p>
                  &quot;So when he told me about Alice, I was mostly interested in whether she could
                  handle that — because it is not always easy being loved by someone who insists on
                  fixing things. And what I noticed, the first weekend I spent with the pair of them,
                  is that she doesn&apos;t stop him. She just quietly makes sure he eats something
                  first.&quot;
                </p>
                <p>
                  &quot;Josh, you have been the most reliable thing in my adult life, and I have never
                  once said that to your face, so you are getting it in front of a hundred and twenty
                  people and a microphone.&quot;
                </p>
                <p>
                  &quot;Alice, thank you for taking him on. Everyone, please be upstanding — to Josh and
                  Alice.&quot;
                </p>
              </CardContent>
            </Card>
            <div className="mt-6 bg-muted p-6 rounded-lg max-w-3xl mx-auto">
              <h3 className="font-display text-xl font-medium mb-3 text-foreground">What makes it land</h3>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>The opening states the relationship and gets a laugh in one sentence, with no throat-clearing.</li>
                <li>It commits to one era — the shared house — instead of surveying twelve years.</li>
                <li>The boiler story is funny because of the detail, not because of a punchline.</li>
                <li>The same trait that carries the joke carries the serious paragraph, so nothing is wasted.</li>
                <li>The sincere beat is a specific incident with a date, not an adjective.</li>
                <li>The observation about the partner is something he noticed, not a compliment he invented.</li>
                <li>The most emotional line is named as unusual — which is exactly why it lands.</li>
              </ul>
            </div>
          </section>

          {/* Connection to the tool */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Let the Tool Do the Choosing
            </h2>
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-6">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <Handshake className="w-10 h-10 text-primary" />
                    <span className="text-2xl text-muted-foreground">→</span>
                    <Mic className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <p className="text-lg text-foreground mb-6 text-center">
                  You do not have a blank page problem. You have a{' '}
                  <strong>too many pages</strong> problem.
                </p>
                <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
                  Answer seven questions about him, throw in the stories you keep coming back to, and
                  our generator returns a structured draft at the right length. Seeing which memories
                  survive the cut is usually the moment the speech becomes obvious — then rewrite the
                  lines that don&apos;t sound like you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/creator#start">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
                      Write Your Best Friend&apos;s Speech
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

          <FaqSection items={bestFriendFaqs} title="Best Friend Best Man Speech FAQs" />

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
                  Going for laughs? See{' '}
                  <Link href="/funny-best-man-speech" className="text-primary hover:underline">
                    how to write a funny best man speech
                  </Link>{' '}
                  without losing the room.
                </li>
                <li>
                  Want to keep it brief? Read our guide to the{' '}
                  <Link href="/short-best-man-speech" className="text-primary hover:underline">
                    short best man speech
                  </Link>
                  .
                </li>
                <li>
                  Speaking for family instead? We have guides for a{' '}
                  <Link href="/best-man-speech-for-brother" className="text-primary hover:underline">
                    brother
                  </Link>{' '}
                  and a{' '}
                  <Link href="/best-man-speech-for-cousin" className="text-primary hover:underline">
                    cousin
                  </Link>
                  .
                </li>
                <li>
                  Speaking at his bachelor party too? The{' '}
                  <Link href="/bachelor-party-speech" className="text-primary hover:underline">
                    bachelor party speech guide
                  </Link>{' '}
                  covers the shorter, looser toast.
                </li>
              </ul>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center">
            <Card className="bg-primary text-primary-foreground border-primary stage-ring">
              <CardContent className="pt-8 pb-8">
                <Trophy className="w-12 h-12 mx-auto mb-4" />
                <h2 className="font-display text-3xl font-medium mb-4">Years of Material, One Speech</h2>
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
