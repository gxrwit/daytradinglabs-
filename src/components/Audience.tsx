"use client";

import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  timestamp: string;
  text: string;
}

const testimonials: Testimonial[] = [
  { name: "Arjun Mehta", timestamp: "Today at 2:25 PM", text: '@Gxrwit || The Market Bender because of your strategy in my first time I passed out a funding account...but I blown that account but that\'s a different story... because now I have confidence that I can get another funding account...' },
  { name: "Noah Williams", timestamp: "Today at 3:46 PM", text: "Best course, also the course is being updated constantly, you will get to know how gold really behaves once you give some time. A secret you can apply these secrets on BTC as well" },
  { name: "Priya Sharma", timestamp: "06/09/2024 6:57 PM", text: 'It\'s a wonderful course, very systematically designed with lots of hard work by @Gxrwit || The Market Bender. This course can give new life to their viewers and followers by giving huge earnings opportunities. Must go, purchase, practice and earn money 👍👍' },
  { name: "Nick Miller", timestamp: "Today at 1:20 PM", text: "@Gxrwit || The Market Bender 17 secret of gold is a life changing course it gives you confidence, discipline and many more things it is not just a course it is everything for a trader 📈" },
  { name: "Rohit Verma", timestamp: "Today at 8:47 PM", text: "He explains each and every step for backtesting which is actually good.. backtesting is pillar for trading. Beautifully explained by him. Overall course 5/5. If we follow all the steps no doubt we will become profitable but he's just giving you the road map - we should have the patience, lots of time, efforts and self discipline." },
  { name: "Blake Peterson", timestamp: "Today at 11:27 PM", text: "I was a beginner in forex and the whole markets were new to me. I came across @Gxrwit || The Market Bender and his journey was typically same as mine. I joined the discord and later bought the courses which are literally everything I wanted and was searching for throughout the internet." },
  { name: "Ananya Gupta", timestamp: "Today at 1:16 AM", text: "The 17 secrets of gold course is a game changer. @Gxrwit || The Market Bender has put together something truly special. The way he explains market structure and liquidity is unmatched. Highly recommend to anyone serious about trading." },
  { name: "Ryan Scott", timestamp: "Today at 2:30 AM", text: "I've been trading for 3 years and this is the first time I've seen someone break down gold trading so clearly. @Gxrwit || The Market Bender you're a legend. The mentorship is worth every penny." },
  { name: "Vikram Patel", timestamp: "Yesterday at 7:15 AM", text: "Finally passed my FTMO challenge after 6 attempts. The risk management framework from @Gxrwit || The Market Bender is what made the difference. Thank you for sharing your knowledge." },
  { name: "Paige Moreno", timestamp: "Yesterday at 9:45 AM", text: "Started with zero knowledge about forex. Now I can read charts, understand liquidity, and take profitable trades. @Gxrwit || The Market Bender course is truly beginner friendly yet advanced enough for experienced traders." },
  { name: "Kavya Reddy", timestamp: "Yesterday at 11:30 AM", text: "The psychology module alone is worth 10x the course price. @Gxrwit || The Market Bender helped me understand why I was losing even when my analysis was right. Game changing stuff." },
  { name: "Derek Walsh", timestamp: "Yesterday at 1:20 PM", text: "Gold analysis by @Gxrwit || The Market Bender is absolutely insane. Called every major move this week. Followed his analysis and made 150 pips in 3 days. This is real." },
  { name: "Raj Kapoor", timestamp: "Yesterday at 3:45 PM", text: "Was struggling with consistency for 2 years. Joined the community and implemented the systems taught here. Now I'm green 8 out of 10 days. The framework is real." },
  { name: "Kyle Vance", timestamp: "Yesterday at 5:30 PM", text: "The way @Gxrwit || The Market Bender explains market structure is unlike anything I've seen. It finally clicked. Now I can see exactly where smart money is positioning." },
  { name: "Neha Joshi", timestamp: "Yesterday at 7:00 PM", text: "From blowing 3 accounts to consistently profitable in 4 months. The mentorship program is hands down the best investment I've made in my trading career." },
  { name: "Liam Foster", timestamp: "Yesterday at 8:45 PM", text: "I was about to give up on trading. Then I found @Gxrwit || The Market Bender and everything changed. Not just the strategies but the mindset shift. Thank you for saving my trading journey." },
  { name: "Aarav Singh", timestamp: "2 days ago at 6:30 AM", text: "The 17 secrets of gold course is pure gold (pun intended). Every single secret is actionable and profitable. Applied 3 of them and saw immediate improvement in my gold trading." },
  { name: "Reese Grant", timestamp: "2 days ago at 9:15 AM", text: "I've taken multiple courses costing 10x more. None of them come close to the quality of content @Gxrwit || The Market Bender provides. This is the real deal." },
  { name: "Isha Nair", timestamp: "2 days ago at 11:00 AM", text: "Backtesting was always boring to me until I saw @Gxrwit || The Market Bender approach. Now I actually enjoy it and it's improved my trading massively." },
  { name: "Victor Reyes", timestamp: "2 days ago at 1:30 PM", text: "The community alone is worth joining. Everyone helps each other, shares analysis, and keeps each other accountable. @Gxrwit || The Market Bender has built something special here." },
  { name: "Aditya Shah", timestamp: "2 days ago at 3:15 PM", text: "Trading was lonely before. Now I have mentors who actually care about my progress. The weekly live sessions are incredibly valuable. Thank you @Gxrwit || The Market Bender." },
  { name: "Jake Foster", timestamp: "2 days ago at 5:45 PM", text: "I was skeptical about online courses but this one is different. @Gxrwit || The Market Bender actually trades and shares real results. The transparency is refreshing." },
  { name: "Diya Malhotra", timestamp: "2 days ago at 7:30 PM", text: "Made my first $1000 from trading this month. Still a long way to go but this community gave me the foundation. @Gxrwit || The Market Bender framework is solid." },
  { name: "Nolan Blake", timestamp: "2 days ago at 9:00 PM", text: "The risk management section alone saved me thousands. I was over-leveraging like crazy. @Gxrwit || The Market Bender opened my eyes to proper position sizing." },
  { name: "Karan Bhatia", timestamp: "3 days ago at 8:15 AM", text: "Gold has always been my favorite market but I could never figure it out. The 17 secrets course changed everything. Now gold is my most profitable market. Thank you!" },
  { name: "Miles Walker", timestamp: "3 days ago at 10:30 AM", text: "The discipline and consistency framework taught here is applicable beyond trading. It's changed how I approach life. @Gxrwit || The Market Bender you're a true mentor." },
  { name: "Sanya Desai", timestamp: "3 days ago at 12:45 PM", text: "I've doubled my account in 2 months following the strategies taught here. Not financial advice but this works if you work it. @Gxrwit || The Market Bender is legit." },
  { name: "Adam Hart", timestamp: "3 days ago at 2:30 PM", text: "The live trading sessions are worth their weight in gold. Watching @Gxrwit || The Market Bender analyze and execute trades in real time taught me more than hours of theory." },
  { name: "Ravi Chandra", timestamp: "3 days ago at 4:15 PM", text: "Finally understand what they mean by 'trade the market not your opinion'. The psychological framework here is unmatched. Green 12 out of 14 days this month." },
  { name: "Riley Stone", timestamp: "3 days ago at 6:45 PM", text: "The discord community is incredibly active and supportive. @Gxrwit || The Market Bender is always there to answer questions. This is what real mentorship looks like." },
  { name: "Pooja Srinivasan", timestamp: "3 days ago at 8:30 PM", text: "Failed my prop firm challenge 4 times. After implementing the strategies from this course, passed on my first attempt. The difference is night and day." },
  { name: "Kieran Dunn", timestamp: "4 days ago at 7:00 AM", text: "I was breakeven for 2 years. In 3 months of following this framework, I'm consistently profitable. @Gxrwit || The Market Bender knows exactly what traders need." },
];

const indianImgIds = [3, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38, 41, 44, 47, 50, 53, 56, 59, 62, 65, 68];
const internationalImgIds = [1, 2, 4, 6, 7, 9, 10, 12, 13, 15, 16, 18, 19, 21, 22, 24, 25, 27, 28, 30, 31, 33, 34, 36, 37, 39, 40, 42, 43, 45, 46, 48, 49, 51, 52, 54, 55, 57, 58, 60, 61, 63, 64, 66, 67, 69, 70];
let indianIdx = 0;
let intlIdx = 0;

const indianSurnames = new Set(["Mehta", "Sharma", "Verma", "Gupta", "Patel", "Reddy", "Kapoor", "Joshi", "Singh", "Nair", "Shah", "Malhotra", "Bhatia", "Desai", "Chandra", "Srinivasan"]);

function PersonAvatar({ name }: { name: string }) {
  const surname = name.split(" ").pop() || "";
  const isIndian = indianSurnames.has(surname);
  const id = isIndian
    ? indianImgIds[indianIdx++ % indianImgIds.length]
    : internationalImgIds[intlIdx++ % internationalImgIds.length];
  return (
    <div className="w-[42px] h-[42px] rounded-full mr-3 shrink-0 overflow-hidden bg-[#1a1a1a]">
      <img
        src={`https://i.pravatar.cc/150?img=${id}`}
        alt=""
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

function Card({ t }: { t: Testimonial }) {
  const parts = t.text.split(/(@Gxrwit \|\| The Market Bender)/g);
  return (
    <div className="bg-[#111] border border-[#1f1f1f] rounded-[14px] p-[22px] w-[360px] flex-shrink-0 select-none">
      <div className="flex items-center mb-[14px]">
        <PersonAvatar name={t.name} />
        <div className="flex flex-col">
          <span className="font-semibold text-[15px] text-white">{t.name}</span>
          <span className="text-[12px] text-[#777] mt-[2px]">{t.timestamp}</span>
        </div>
      </div>
      <p className="text-[14px] text-[#ccc] leading-[1.6]">
        {parts.map((part, i) =>
          part === "@Gxrwit || The Market Bender" ? (
            <span key={i} className="text-[#5865F2] bg-[rgba(88,101,242,0.15)] px-[4px] py-[1px] rounded-[3px] font-medium">
              {part}
            </span>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </p>
    </div>
  );
}

function Row({ items, reverse }: { items: Testimonial[]; reverse: boolean }) {
  return (
    <div className="w-full overflow-hidden relative mb-[30px] [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <div
        className="flex gap-[25px] w-max"
        style={{
          animation: `${reverse ? "scrollRight" : "scrollLeft"} 40s linear infinite`,
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = "paused"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = "running"; }}
      >
        {[...items, ...items].map((t, i) => (
          <Card key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function Audience() {
  const mid = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, mid);
  const row2 = testimonials.slice(mid);

  return (
    <section id="audience" className="relative py-[60px] md:py-[80px] overflow-hidden bg-black">
      <style jsx>{`
        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-[60px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block bg-[#1a1a1a] text-[#ccc] px-[20px] py-[8px] rounded-[20px] text-[14px] mb-[25px]">
            Our Students
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-white mb-[20px] leading-tight">
            What Our Audience Say
          </h1>
          <p className="text-[#888] text-[18px] max-w-[600px] mx-auto">
            We receive hundreds of these every month &mdash; and it takes with a lot of pride.
          </p>
        </motion.div>
      </div>

      <div className="hidden md:block relative z-10">
        <Row items={row1} reverse={false} />
        <Row items={row2} reverse={true} />
      </div>

      <div className="md:hidden relative z-10 px-4 space-y-4">
        {testimonials.slice(0, 6).map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
          >
            <Card t={t} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
