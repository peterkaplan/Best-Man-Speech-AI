import { Metadata } from 'next';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import JsonLd from '@/components/JsonLd';
import FaqSection from '@/components/FaqSection';
import ArticleDates from '@/components/ArticleDates';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { tipsFaqs } from '@/lib/faqs';

export const metadata: Metadata = {
  title: 'Best Man Speech Tips: What to Do and What to Avoid',
  description: 'Practical best man speech tips — what to include, what to leave out, how long to speak, and how to open and close. Plus answers to the questions best men actually ask.',
};

const BestManSpeechTips = () => {
  const dos = [
    "Introduce yourself and how you know the groom.",
    "Mention the groom's good qualities (kindness, adventurous spirit, etc.).",
    "Discuss how the new spouse has positively affected the groom.",
    "Include short anecdotes that exemplify the groom's qualities.",
    "If you know the new spouse well, include positive points about them too.",
    "Acknowledge the effort put into the wedding and how beautiful it turned out.",
    "For a toast, include a call to action at the end."
  ];

  const donts = [
    "Comment on anyone's appearance unless you know them extremely well.",
    "Tell embarrassing or humiliating anecdotes about anyone, even the groom.",
    "Share 'need-to-know' anecdotes about anyone (e.g., pregnancy scares, drug use).",
    "Be mean, even if you think it's funny.",
    "Include 'ball and chain', 'whipped', 'trapped', or 'simp' jokes.",
    "Ramble - keep it under 5 minutes, preferably closer to 3."
  ];

  return (
    <div className="min-h-screen bg-background py-24 px-4 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Best Man Speech Tips', path: '/tips' },
        ])}
      />
      <JsonLd data={faqSchema(tipsFaqs, '/tips')} />
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-foreground mb-4 text-center glow-text">Best Man Speech Tips</h1>
        <div className="text-center mb-10">
          <ArticleDates path="/tips" />
        </div>

        <div className="bg-card border border-border/60 rounded-2xl overflow-hidden mb-8">
          <div className="px-6 py-8">
            <p className="text-lg mb-6 text-muted-foreground">Crafting the perfect best man speech can be challenging, but with these tips and the help of Best Man Speech AI, you&apos;ll deliver a memorable and heartfelt speech that will have everyone smiling (and maybe shedding a tear or two).</p>

            <Link href="/creator#start">
              <Button className="w-full mb-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full transition-all duration-300 transform hover:scale-105">
                Get Started with Best Man Speech AI
              </Button>
            </Link>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="font-display text-2xl font-medium text-primary mb-4">Do:</h2>
                <ul className="space-y-4">
                  {dos.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-6 w-6 text-primary mr-2 flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-2xl font-medium text-destructive mb-4">Don&apos;t:</h2>
                <ul className="space-y-4">
                  {donts.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <X className="h-6 w-6 text-destructive mr-2 flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border/60 rounded-2xl overflow-hidden">
          <div className="px-6 py-8">
            <h2 className="font-display text-2xl font-medium text-foreground mb-4">How Best Man Speech AI Can Help</h2>
            <p className="mb-4 text-muted-foreground">Struggling to put these tips into practice? Best Man Speech AI is here to assist you every step of the way:</p>
            <ul className="list-disc list-inside space-y-2 mb-6 text-muted-foreground">
              <li>Generate personalized speech outlines based on your relationship with the groom</li>
              <li>Offer suggestions for appropriate anecdotes and jokes</li>
              <li>Help you strike the right balance between heartfelt and humorous</li>
              <li>Ensure your speech hits all the key points without rambling</li>
              <li>Provide instant feedback and improvements as you refine your speech</li>
            </ul>
            <p className="mb-6 text-muted-foreground">With Best Man Speech AI, you&apos;ll have the confidence to deliver a speech that&apos;s memorable for all the right reasons.</p>
            <Link href="/creator#start">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full transition-all duration-300 transform hover:scale-105">
                Create Your Perfect Speech Now
              </Button>
            </Link>
          </div>
        </div>

        {/* Tables are disproportionately extracted by AI search engines, and
            the site previously had none. This is genuinely useful reference
            data rather than a table for its own sake. */}
        <div className="bg-card border border-border/60 rounded-2xl px-6 py-8 mt-8">
          <h2 className="font-display text-2xl font-medium text-foreground mb-4">How long should each wedding speech be?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-3 pr-4 font-semibold text-foreground">Speech</th>
                  <th scope="col" className="py-3 pr-4 font-semibold text-foreground">Length</th>
                  <th scope="col" className="py-3 pr-4 font-semibold text-foreground">Spoken words</th>
                  <th scope="col" className="py-3 font-semibold text-foreground">When</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/60">
                  <th scope="row" className="py-3 pr-4 font-medium text-foreground">Best man</th>
                  <td className="py-3 pr-4">3–5 min</td>
                  <td className="py-3 pr-4">500–750</td>
                  <td className="py-3">Reception, after the meal</td>
                </tr>
                <tr className="border-b border-border/60">
                  <th scope="row" className="py-3 pr-4 font-medium text-foreground">Bachelor party toast</th>
                  <td className="py-3 pr-4">1–2 min</td>
                  <td className="py-3 pr-4">150–300</td>
                  <td className="py-3">Early evening, over dinner</td>
                </tr>
                <tr className="border-b border-border/60">
                  <th scope="row" className="py-3 pr-4 font-medium text-foreground">Father of the bride</th>
                  <td className="py-3 pr-4">3–5 min</td>
                  <td className="py-3 pr-4">500–750</td>
                  <td className="py-3">Usually first of the speeches</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 pr-4 font-medium text-foreground">Groom</th>
                  <td className="py-3 pr-4">3–5 min</td>
                  <td className="py-3 pr-4">500–750</td>
                  <td className="py-3">Before the best man</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Time yourself out loud rather than estimating from the page — most people read roughly 40% faster
            silently than they speak.
          </p>
        </div>

        <FaqSection items={tipsFaqs} title="Best Man Speech Questions" />

        <div className="bg-card border border-border/60 rounded-2xl px-6 py-8">
          <h2 className="font-display text-2xl font-medium text-foreground mb-4">Keep reading</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>
              Want the full process rather than a checklist? Read our{' '}
              <Link href="/how-to-write-a-speech" className="text-primary hover:underline">
                complete guide to writing a best man speech
              </Link>
              , covering structure, openings, and delivery.
            </li>
            <li>
              Speaking at the bachelor party too? The{' '}
              <Link href="/bachelor-party-speech" className="text-primary hover:underline">
                bachelor party speech guide
              </Link>{' '}
              covers the shorter, looser toast.
            </li>
            <li>
              Rather not start from a blank page? Our free{' '}
              <Link href="/best-man-speech-generator" className="text-primary hover:underline">
                best man speech generator
              </Link>{' '}
              writes a first draft from seven answers.
            </li>
            <li>
              Is the groom your brother? Our{' '}
              <Link href="/best-man-speech-for-brother" className="text-primary hover:underline">
                guide to the best man speech for a brother
              </Link>{' '}
              covers what only a sibling can say.
            </li>
            <li>
              Your{' '}
              <Link href="/best-man-speech-for-best-friend" className="text-primary hover:underline">
                best friend
              </Link>{' '}
              or your{' '}
              <Link href="/best-man-speech-for-cousin" className="text-primary hover:underline">
                cousin
              </Link>
              ? Each has its own guide and worked example.
            </li>
            <li>
              Want it{' '}
              <Link href="/funny-best-man-speech" className="text-primary hover:underline">
                funnier
              </Link>{' '}
              or{' '}
              <Link href="/short-best-man-speech" className="text-primary hover:underline">
                shorter
              </Link>
              ? Both have a dedicated guide.
            </li>
            <li>
              Two grooms? See our{' '}
              <Link href="/twogrooms" className="text-primary hover:underline">
                tips for speeches at two-groom weddings
              </Link>
              .
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BestManSpeechTips;
