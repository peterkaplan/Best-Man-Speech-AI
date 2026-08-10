import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Mic, Star, Users, Clock, Trophy, Heart, HeartHandshake } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/FaqSection';
import ArticleDates from '@/components/ArticleDates';
import { howToSchema, articleSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { brotherFaqs } from '@/lib/faqs';
import { contentDates } from '@/lib/content-dates';

// Title stays under ~39 chars so the "| Best Man Speech AI" template does not
// push the rendered <title> past the ~60-char SERP truncation point.
export const metadata: Metadata = {
  title: 'Best Man Speech for Your Brother',
  description:
    'How to write a best man speech for your brother — what only a sibling can say, how far to roast him with your parents in the room, and a full example.',
  keywords:
    'best man speech for brother, brother best man speech, best man speech brother examples, speech for my brother wedding, younger brother best man speech, older brother wedding speech',
  openGraph: {
    title: 'How to Write a Best Man Speech for Your Brother',
    description:
      'The one speech nobody else in the room can give. Structure, boundaries, a worked example, and the questions brothers actually ask.',
    type: 'article',
    url: 'https://www.bestmanspeechai.com/best-man-speech-for-brother',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Man Speech for Your Brother',
    description:
      'What only a brother can say, how far to roast him with your parents watching, and a full worked example.',
  },
  alternates: {
    canonical: 'https://www.bestmanspeechai.com/best-man-speech-for-brother',
  },
};

const speechTips = {
  dos: [
    { text: 'Use a memory from before anyone else in the room knew him.', icon: CheckCircle },
    { text: 'Say plainly what you think of him — brothers rarely do, and it lands.', icon: CheckCircle },
    { text: 'Give your parents one line near the end. Ten seconds, no more.', icon: CheckCircle },
    { text: 'Spend real time on his partner and what changed in him.', icon: CheckCircle },
    { text: 'Rehearse the emotional sentence until your voice stops catching.', icon: CheckCircle },
  ],
  donts: [
    { text: "Don't run long just because you have thirty years of material.", icon: XCircle },
    { text: "Don't tell a story your mother is hearing for the first time.", icon: XCircle },
    { text: "Don't make it a family history — the couple is the subject.", icon: XCircle },
    { text: "Don't settle old scores, even affectionately. The room can tell.", icon: XCircle },
    { text: "Don't put your most emotional line last, where a wobble ends the speech.", icon: XCircle },
  ],
};

const writingSteps = [
  {
    step: '1',
    title: 'Find the Memory Only You Have',
    description:
      'Everyone else met him as a finished adult. You did not. Reach for something from before the version of him standing there today — a habit at nine, a plan at fifteen, something he was certain about and wrong about. That is the material no friend can bring.',
    icon: Star,
  },
  {
    step: '2',
    title: 'Decide What Your Parents Can Hear',
    description:
      'You have more licence than any friend and a harder audience. Family affection is assumed, so gentle mockery reads as warmth — but a story your mother has never heard reads as a reveal. Run each story through one filter: does this land as fond, or as news?',
    icon: Users,
  },
  {
    step: '3',
    title: 'Build the Before-and-After',
    description:
      'A brother speech has a shape friends cannot borrow: who he was, then who he became when he met his partner. Open with the old story, name the change honestly, then turn to the couple. That progression is the whole speech.',
    icon: Mic,
  },
  {
    step: '4',
    title: 'Land the Toast Without Losing It',
    description:
      'Put the sentence that gets you near the middle, not the end. Close on something simple and steady, raise your glass, and name them both clearly so the room knows to join you.',
    icon: Trophy,
  },
];

export default function BestManSpeechForBrotherPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={howToSchema({
          name: 'How to Write a Best Man Speech for Your Brother',
          description:
            'A four-step plan for writing a best man speech for a brother — choosing a sibling-only memory, setting boundaries with family present, structuring the before-and-after, and delivering the toast.',
          path: '/best-man-speech-for-brother',
          totalTime: 'PT1H',
          // Derived from writingSteps so the markup cannot drift from the page.
          steps: writingSteps.map(({ title, description }) => ({ title, description })),
        })}
      />
      <JsonLd
        data={articleSchema({
          headline: 'Best Man Speech for Your Brother: How to Write It',
          description:
            'How to write a best man speech for your brother — what only a sibling can say, how far to roast him with your parents in the room, and a full example.',
          path: '/best-man-speech-for-brother',
          datePublished: contentDates['/best-man-speech-for-brother'].published,
          dateModified: contentDates['/best-man-speech-for-brother'].updated,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Best Man Speech for Your Brother', path: '/best-man-speech-for-brother' },
        ])}
      />
      <JsonLd data={faqSchema(brotherFaqs, '/best-man-speech-for-brother')} />

      <div className="container mx-auto px-4 py-24">
        {/* Header Section */}
        <div className="text-center mb-20">
          <HeartHandshake className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="font-display text-4xl md:text-6xl font-medium text-foreground mb-6 glow-text">
            Best Man Speech for <span className="text-primary">Your Brother</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-6">
            You have more material than anyone else in the room and less distance from it.
            This guide is about using the first and managing the second.
          </p>

          {/* Front-loaded, self-contained answer — see the note on the
              how-to-write-a-speech page for why this leads. */}
          <div className="max-w-3xl mx-auto mb-6 text-left bg-card border border-border/60 rounded-2xl px-6 py-6">
            <p className="text-muted-foreground leading-relaxed">
              A best man speech for a brother runs{' '}
              <strong className="text-foreground">three to five minutes</strong> — the same length as any
              best man speech, roughly 500 to 750 words. What changes is the material, not the format.
              Every friend in the room met your brother as a finished adult; you watched him become one,
              so lead with a memory from before anyone else knew him. Then say what changed in him when he
              met his partner, and toast them both. Being family gives you more licence to mock him gently
              and less room for revelations — the test is whether a story lands as fond or as news to your
              parents. Give your parents one line near the end, not a tribute. And put your most emotional
              sentence in the middle rather than the final line, so if your voice goes you still have a
              steady toast to finish on.
            </p>
          </div>

          <div className="mb-8">
            <ArticleDates path="/best-man-speech-for-brother" />
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground mb-10">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>6 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Older or younger brother</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <span>Funny &amp; heartfelt</span>
            </div>
          </div>

          <Link href="/creator#start">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
              Write Your Brother&apos;s Speech
            </Button>
          </Link>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">

          {/* Why a brother's speech is different */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Why a Brother&apos;s Speech Is Different
            </h2>
            <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed">
              <p>
                A best friend gives a speech about a friendship. You are giving a speech about a life you
                were present for from the start, in front of the two people who were there for all of it.
                That changes three things.
              </p>
              <p>
                <strong className="text-foreground">You have too much material, not too little.</strong>{' '}
                Most best men struggle to fill four minutes. You could fill forty, and every story feels
                essential to you because you were in it. Almost none of them are essential to the room.
                Choosing well matters more here than writing well.
              </p>
              <p>
                <strong className="text-foreground">Half the room already knows your stories.</strong>{' '}
                Your parents, your other siblings, the aunts and uncles — they have heard the family
                anthology. A story they know still works if you tell it from your angle rather than the
                family&apos;s, but a story that surprises everyone equally is worth more.
              </p>
              <p>
                <strong className="text-foreground">The affection is assumed, so you can be blunter.</strong>{' '}
                When a friend says something sincere about the groom, it is a statement. When a brother
                does, after twenty years of saying nothing of the kind, it is an event. This is the single
                biggest advantage you have — and most brothers waste it by hiding behind jokes the whole
                way through.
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

          {/* Older vs younger brother */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              Older Brother or Younger Brother?
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              The same four steps apply, but the natural angle is different — and playing to the one you
              actually have is easier than manufacturing the other.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card border-border/60">
                <CardHeader>
                  <CardTitle className="font-display text-2xl font-medium text-foreground">
                    If you&apos;re the older brother
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Your angle is having watched him arrive. You remember him before he was interesting,
                    and you are the only person who can describe the distance between then and now.
                  </p>
                  <p>
                    The trap is sounding like a second father. Keep the pride in, take the appraisal out —
                    &quot;I&apos;m proud of the man he&apos;s become&quot; is a school report. Say what you
                    actually noticed change and let the room draw the conclusion.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/60">
                <CardHeader>
                  <CardTitle className="font-display text-2xl font-medium text-foreground">
                    If you&apos;re the younger brother
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Your angle is having copied him. Looking up to someone is genuinely moving material,
                    and admitting it out loud is something brothers almost never do in public.
                  </p>
                  <p>
                    The trap is apologising for your position — no &quot;I know I&apos;m only the little
                    brother&quot; openings. Fifteen years of copying everything he did is a stronger first
                    line than any joke you could write.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Worked example */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-4">
              A Best Man Speech for a Brother: Full Example
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              Around 340 words — a little over two and a half minutes out loud. Short by best man
              standards, and deliberately so: one story, one turn, one toast.
            </p>
            <Card className="bg-card border-border/60 max-w-3xl mx-auto">
              <CardContent className="pt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  &quot;For anyone who doesn&apos;t know me — I&apos;m Dan, I&apos;m Michael&apos;s
                  younger brother, and I&apos;ve been following him around since 1994.&quot;
                </p>
                <p>
                  &quot;When Michael was eleven he decided he was going to be a marine biologist. Not
                  wanted to be — was going to be. He read every book in the library about it, he made me
                  test him on types of shark, and he told our mum, in writing, that the family holiday
                  should be rescheduled around the tides.&quot;
                </p>
                <p>
                  &quot;He is an accountant. In Reading. But here&apos;s the thing — he still knows every
                  type of shark. Ask him later. He has never once let go of something he decided to care
                  about, and I have watched him do that with a career, with a football team that has given
                  him nothing back in thirty years, and with the people he loves.&quot;
                </p>
                <p>
                  &quot;Which brings me to Priya. I met her about a month after they started seeing each
                  other, and I remember going home and telling our parents that Michael had gone quiet in
                  a way I&apos;d never seen. Not nervous. Settled. He&apos;d stopped performing. That
                  was four years ago and he hasn&apos;t started again since, and I think that is the most
                  useful thing I can tell you about what she has done for him.&quot;
                </p>
                <p>
                  &quot;Mum, Dad — you should be very pleased with today. I know I am.&quot;
                </p>
                <p>
                  &quot;Michael, you have been an extremely difficult act to follow for thirty-one years,
                  and I would not have wanted anyone else out in front. Priya, welcome to it. Everyone,
                  please raise your glasses — to Michael and Priya.&quot;
                </p>
              </CardContent>
            </Card>
            <div className="mt-6 bg-muted p-6 rounded-lg max-w-3xl mx-auto">
              <h3 className="font-display text-xl font-medium mb-3 text-foreground">What makes it land</h3>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>The opening states the relationship in one line and moves straight into a story.</li>
                <li>The shark story is sibling-only material — no friend was there for it.</li>
                <li>The joke is about a harmless obsession, so it reads as fond rather than as a reveal.</li>
                <li>The same trait that carries the joke carries the sincere turn, so nothing is wasted.</li>
                <li>The observation about the partner is specific and evidenced, not a compliment.</li>
                <li>The parents get one line, near the end, and it does not become a second speech.</li>
                <li>The emotional beat sits before the toast, so the last line stays steady.</li>
              </ul>
            </div>
          </section>

          {/* Connection to the tool */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-medium text-center text-foreground mb-8">
              Let the Tool Do the Cutting
            </h2>
            <Card className="bg-primary/10 border-primary/30">
              <CardContent className="pt-8 pb-8">
                <div className="text-center mb-6">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <Users className="w-10 h-10 text-primary" />
                    <span className="text-2xl text-muted-foreground">→</span>
                    <Mic className="w-10 h-10 text-primary" />
                  </div>
                </div>
                <p className="text-lg text-foreground mb-6 text-center">
                  The hard part of a brother&apos;s speech is not writing — it is{' '}
                  <strong>choosing</strong>.
                </p>
                <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
                  Answer seven questions about him, put in the stories you keep circling back to, and our
                  generator returns a structured draft at the right length. You get to see which memories
                  actually earn their place once they are on the page — then rewrite the lines that
                  don&apos;t sound like you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/creator#start">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
                      Write Your Brother&apos;s Speech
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

          <FaqSection items={brotherFaqs} title="Brother Best Man Speech FAQs" />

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
                  For the full process — structure, openings, delivery — read our{' '}
                  <Link href="/how-to-write-a-speech" className="text-primary hover:underline">
                    complete guide to writing a best man speech
                  </Link>
                  .
                </li>
                <li>
                  Not a sibling? We also have guides for a{' '}
                  <Link href="/best-man-speech-for-best-friend" className="text-primary hover:underline">
                    best friend
                  </Link>{' '}
                  and a{' '}
                  <Link href="/best-man-speech-for-cousin" className="text-primary hover:underline">
                    cousin
                  </Link>
                  .
                </li>
                <li>
                  Want more laughs, or less time? See{' '}
                  <Link href="/funny-best-man-speech" className="text-primary hover:underline">
                    how to write a funny best man speech
                  </Link>{' '}
                  and the{' '}
                  <Link href="/short-best-man-speech" className="text-primary hover:underline">
                    short best man speech
                  </Link>{' '}
                  guide.
                </li>
                <li>
                  Speaking at his bachelor party too? The{' '}
                  <Link href="/bachelor-party-speech" className="text-primary hover:underline">
                    bachelor party speech guide
                  </Link>{' '}
                  covers the shorter, looser toast.
                </li>
                <li>
                  Short on time? Our{' '}
                  <Link href="/tips" className="text-primary hover:underline">
                    best man speech tips
                  </Link>{' '}
                  are the do&apos;s, don&apos;ts, and timings in one page.
                </li>
                <li>
                  Your brother marrying another man? See our{' '}
                  <Link href="/twogrooms" className="text-primary hover:underline">
                    guide to speeches at two-groom weddings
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
                <h2 className="font-display text-3xl font-medium mb-4">One Speech, One Brother, One Shot</h2>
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
