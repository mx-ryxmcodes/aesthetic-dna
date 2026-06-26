"use client";
import { useState, useEffect } from "react";

const allQuestions = [
  {
    question: "It's 2am. You are…",
    options: [
      { text: "Pressed flowers in a journal, fairy lights on, lo-fi playing", aesthetic: "Cottagecore" },
      { text: "Bedazzling something that didn't need bedazzling", aesthetic: "Y2K" },
      { text: "Reading a 400 page book with a cold cup of tea", aesthetic: "Dark Academia" },
      { text: "Making something no one asked for and loving it", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your camera roll is 90%…",
    options: [
      { text: "Soft blurry photos of plants, coffee, and golden hour", aesthetic: "Cottagecore" },
      { text: "Selfies with butterfly clips and low-rise everything", aesthetic: "Y2K" },
      { text: "Screenshots of quotes and architecture I'll never visit", aesthetic: "Dark Academia" },
      { text: "Blurry photos that somehow look cinematic", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "You're designing something. Your first move is…",
    options: [
      { text: "Find the most delicate serif font and a muted green palette", aesthetic: "Cottagecore" },
      { text: "Pick the most chaotic gradient and add a chrome effect", aesthetic: "Y2K" },
      { text: "Open 14 tabs of references and take handwritten notes", aesthetic: "Dark Academia" },
      { text: "Just start and figure it out halfway through", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your ideal workspace is…",
    options: [
      { text: "Café with my headphones in, pretending I'm in a movie", aesthetic: "Cottagecore" },
      { text: "My bed. It's always my bed.", aesthetic: "Y2K" },
      { text: "Dark mode everything, one lamp, no noise", aesthetic: "Dark Academia" },
      { text: "Chaotic desk but I know where everything is", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your energy is most like…",
    options: [
      { text: "A mood board that never became a project", aesthetic: "Cottagecore" },
      { text: "A glitching screen that's still somehow beautiful", aesthetic: "Y2K" },
      { text: "The loading screen that takes forever but delivers", aesthetic: "Dark Academia" },
      { text: "An unfinished draft saved at 3am", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your playlist right now is…",
    options: [
      { text: "Soft acoustic, rain sounds, and songs in languages I don't speak", aesthetic: "Cottagecore" },
      { text: "2000s pop I'm not ashamed of, on full volume", aesthetic: "Y2K" },
      { text: "Classical music or jazz because I'm focusing", aesthetic: "Dark Academia" },
      { text: "One song on repeat for 6 hours straight", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "You find an old notebook. It's full of…",
    options: [
      { text: "Pressed leaves, doodles of flowers, and half-written poems", aesthetic: "Cottagecore" },
      { text: "Sticker collections, glittery gel pen writing, and magazine cutouts", aesthetic: "Y2K" },
      { text: "Dense notes, underlined quotes, and question marks everywhere", aesthetic: "Dark Academia" },
      { text: "47 unfinished project ideas and one grocery list", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your ideal Saturday is…",
    options: [
      { text: "Farmers market, a long walk, making something from scratch", aesthetic: "Cottagecore" },
      { text: "Thrift shopping, trying a viral trend, taking pictures of everything", aesthetic: "Y2K" },
      { text: "Museum, bookshop, overpriced coffee, feeling very intellectual", aesthetic: "Dark Academia" },
      { text: "Started 3 projects, finished none, had a great time", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "When you're stressed you…",
    options: [
      { text: "Make tea, light a candle, go touch some grass literally", aesthetic: "Cottagecore" },
      { text: "Rearrange my entire room and change my hair", aesthetic: "Y2K" },
      { text: "Make a very detailed list and then stare at it", aesthetic: "Dark Academia" },
      { text: "Open 12 tabs, start something new, forget what I was stressed about", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your dream trip is…",
    options: [
      { text: "A tiny cottage in the English countryside, no wifi", aesthetic: "Cottagecore" },
      { text: "Tokyo, neon lights, 7-Eleven at midnight, every photo is a banger", aesthetic: "Y2K" },
      { text: "Prague or Edinburgh, cobblestones, old libraries, grey skies", aesthetic: "Dark Academia" },
      { text: "Wherever the cheapest flight goes, figure it out when I land", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your friend group is…",
    options: [
      { text: "2 close friends and a plant", aesthetic: "Cottagecore" },
      { text: "Online mutuals who get me", aesthetic: "Y2K" },
      { text: "A book club I started", aesthetic: "Dark Academia" },
      { text: "Everyone and no one simultaneously", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "You cancel plans because…",
    options: [
      { text: "The weather is perfect for staying in", aesthetic: "Cottagecore" },
      { text: "I found a new hyperfixation", aesthetic: "Y2K" },
      { text: "I need to finish this essay I started for fun", aesthetic: "Dark Academia" },
      { text: "I simply wasn't feeling it", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your love language is…",
    options: [
      { text: "Acts of service and homemade gifts", aesthetic: "Cottagecore" },
      { text: "Chaos and inside jokes", aesthetic: "Y2K" },
      { text: "Long letters and meaningful playlists", aesthetic: "Dark Academia" },
      { text: "Sending memes at 3am", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "In a group project you are…",
    options: [
      { text: "The one who makes it look pretty", aesthetic: "Cottagecore" },
      { text: "The one with 47 ideas", aesthetic: "Y2K" },
      { text: "The one who researches everything", aesthetic: "Dark Academia" },
      { text: "The one who disappears and reappears with the finished thing", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your texting style is…",
    options: [
      { text: "Thoughtful paragraphs", aesthetic: "Cottagecore" },
      { text: "Unhinged voice notes", aesthetic: "Y2K" },
      { text: "One word then radio silence", aesthetic: "Dark Academia" },
      { text: "Essays with no punctuation", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your wardrobe is mostly…",
    options: [
      { text: "Linen, floral, second-hand", aesthetic: "Cottagecore" },
      { text: "Y2K finds, sparkles, platform shoes", aesthetic: "Y2K" },
      { text: "Blazers, turtlenecks, vintage", aesthetic: "Dark Academia" },
      { text: "Whatever was clean and somehow works", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your shoes say…",
    options: [
      { text: "I walked through a garden to get here", aesthetic: "Cottagecore" },
      { text: "I'm going to a concert in 2003", aesthetic: "Y2K" },
      { text: "I read Dostoevsky on the bus", aesthetic: "Dark Academia" },
      { text: "I own 12 pairs and wear 2", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your bag has…",
    options: [
      { text: "A book, lip balm, dried flowers", aesthetic: "Cottagecore" },
      { text: "Everything. Literally everything", aesthetic: "Y2K" },
      { text: "A notebook, highlighters, earphones", aesthetic: "Dark Academia" },
      { text: "My phone, keys, mystery receipts", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your hair on a regular day…",
    options: [
      { text: "Braided or loose with flowers", aesthetic: "Cottagecore" },
      { text: "Space buns or bold colour", aesthetic: "Y2K" },
      { text: "Classic and intentional", aesthetic: "Dark Academia" },
      { text: "Tried 3 styles, ended up in a bun", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your signature scent is…",
    options: [
      { text: "Vanilla, rose, something earthy", aesthetic: "Cottagecore" },
      { text: "Sweet, fruity, a little loud", aesthetic: "Y2K" },
      { text: "Smoky, woody, old books", aesthetic: "Dark Academia" },
      { text: "Whatever I grabbed this morning", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your go-to drink is…",
    options: [
      { text: "Herbal tea in a ceramic mug", aesthetic: "Cottagecore" },
      { text: "Iced matcha with oat milk", aesthetic: "Y2K" },
      { text: "Black coffee, no exceptions", aesthetic: "Dark Academia" },
      { text: "Whatever's closest", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your ideal meal is…",
    options: [
      { text: "Homemade soup with crusty bread", aesthetic: "Cottagecore" },
      { text: "Trendy café food that photographs well", aesthetic: "Y2K" },
      { text: "Something complex I spent 2 hours making", aesthetic: "Dark Academia" },
      { text: "Cereal at midnight, honestly", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your grocery run looks like…",
    options: [
      { text: "Farmers market with a tote bag", aesthetic: "Cottagecore" },
      { text: "Aesthetic snacks and bubble tea", aesthetic: "Y2K" },
      { text: "Specific ingredients for one very specific recipe", aesthetic: "Dark Academia" },
      { text: "Impulse buys and forgotten list", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your sleep schedule is…",
    options: [
      { text: "Early to bed, up with the sun", aesthetic: "Cottagecore" },
      { text: "Irregular but make it fashion", aesthetic: "Y2K" },
      { text: "Late because I was reading", aesthetic: "Dark Academia" },
      { text: "What is sleep", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your morning routine is…",
    options: [
      { text: "Slow, intentional, tea first", aesthetic: "Cottagecore" },
      { text: "Chaotic but make it cute", aesthetic: "Y2K" },
      { text: "Structured, journaled, planned", aesthetic: "Dark Academia" },
      { text: "Snooze × 4, then panic", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your phone wallpaper is…",
    options: [
      { text: "A soft nature photo I took", aesthetic: "Cottagecore" },
      { text: "Y2K graphic or aesthetic edit", aesthetic: "Y2K" },
      { text: "Dark, moody, cinematic", aesthetic: "Dark Academia" },
      { text: "Default because I never changed it", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your most used app is…",
    options: [
      { text: "Pinterest", aesthetic: "Cottagecore" },
      { text: "TikTok", aesthetic: "Y2K" },
      { text: "Notion or Goodreads", aesthetic: "Dark Academia" },
      { text: "14 apps equally and none of them", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your browser has…",
    options: [
      { text: "5 tabs, all intentional", aesthetic: "Cottagecore" },
      { text: "30 tabs, all important", aesthetic: "Y2K" },
      { text: "Research tabs I'll never close", aesthetic: "Dark Academia" },
      { text: "Tabs I'm scared to count", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your camera roll aesthetic is…",
    options: [
      { text: "Golden hour, plants, texture", aesthetic: "Cottagecore" },
      { text: "Trendy, posed, colour coordinated", aesthetic: "Y2K" },
      { text: "Architecture, quotes, moody", aesthetic: "Dark Academia" },
      { text: "Blurry, random, somehow a vibe", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your online presence is…",
    options: [
      { text: "Soft, curated, nature-forward", aesthetic: "Cottagecore" },
      { text: "Loud, fun, chronically online", aesthetic: "Y2K" },
      { text: "Intellectual, minimal, rare posts", aesthetic: "Dark Academia" },
      { text: "Chaotic good, unhinged captions", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your hobby nobody knows about is…",
    options: [
      { text: "Pressing flowers or making candles", aesthetic: "Cottagecore" },
      { text: "Curating the perfect playlist", aesthetic: "Y2K" },
      { text: "Annotating books with colour codes", aesthetic: "Dark Academia" },
      { text: "Starting projects at midnight", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your creative process is…",
    options: [
      { text: "Slow, intuitive, nature-inspired", aesthetic: "Cottagecore" },
      { text: "Loud music, fast ideas, sparkles", aesthetic: "Y2K" },
      { text: "Research first, then execute", aesthetic: "Dark Academia" },
      { text: "Chaos until suddenly it works", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your journal looks like…",
    options: [
      { text: "Pressed flowers, washi tape, soft doodles", aesthetic: "Cottagecore" },
      { text: "Stickers everywhere, glitter pens", aesthetic: "Y2K" },
      { text: "Dense writing, underlines, index tabs", aesthetic: "Dark Academia" },
      { text: "3 entries then abandoned, repeated", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your art style is…",
    options: [
      { text: "Soft watercolours and botanicals", aesthetic: "Cottagecore" },
      { text: "Bold, graphic, maximalist", aesthetic: "Y2K" },
      { text: "Classical references, detailed", aesthetic: "Dark Academia" },
      { text: "Abstract, experimental, what is this", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "If you made a zine it would be about…",
    options: [
      { text: "Slow living and seasonal rituals", aesthetic: "Cottagecore" },
      { text: "Y2K fashion and pop culture", aesthetic: "Y2K" },
      { text: "Philosophy and literary criticism", aesthetic: "Dark Academia" },
      { text: "Everything and nothing, 47 pages", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your villain arc would be…",
    options: [
      { text: "Moving to a remote cottage and ghosting everyone", aesthetic: "Cottagecore" },
      { text: "Becoming a fashion icon who breaks all rules", aesthetic: "Y2K" },
      { text: "Writing a scathing intellectual essay", aesthetic: "Dark Academia" },
      { text: "Disappearing and resurfacing with a finished project", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "A stranger describes you as…",
    options: [
      { text: "So warm and calming", aesthetic: "Cottagecore" },
      { text: "Literally iconic", aesthetic: "Y2K" },
      { text: "Intimidatingly smart", aesthetic: "Dark Academia" },
      { text: "I can't explain it but I love their energy", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your roman empire is…",
    options: [
      { text: "The idea of living off the land", aesthetic: "Cottagecore" },
      { text: "Early 2000s internet culture", aesthetic: "Y2K" },
      { text: "The golden age of literature", aesthetic: "Dark Academia" },
      { text: "That one unfinished project that could've changed everything", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "Your chaotic trait is…",
    options: [
      { text: "Collecting things I'll never use", aesthetic: "Cottagecore" },
      { text: "Reinventing my personality seasonally", aesthetic: "Y2K" },
      { text: "Knowing everything about one niche topic", aesthetic: "Dark Academia" },
      { text: "Starting 6 things before finishing 1", aesthetic: "Chaotic Creative" },
    ],
  },
  {
    question: "If your aesthetic was a weather…",
    options: [
      { text: "Misty morning after rain", aesthetic: "Cottagecore" },
      { text: "Electric storm with neon lights", aesthetic: "Y2K" },
      { text: "Grey overcast perfect for reading", aesthetic: "Dark Academia" },
      { text: "Unpredictable, changes every hour", aesthetic: "Chaotic Creative" },
    ],
  },
];

const results: Record<string, { title: string; description: string; palette: string[]; vibes: string[] }> = {
  Cottagecore: {
    title: "🌿 Cottagecore",
    description: "You are soft mornings, wildflower fields, and homemade everything. Your aesthetic is a gentle rebellion against hustle culture — you'd rather bake bread and press flowers than attend a single unnecessary meeting.",
    palette: ["#c8d5b9", "#8fc0a9", "#faf3dd", "#68b0ab"],
    vibes: ["soft", "slow living", "handmade", "nature", "cozy", "dreamy"],
  },
  Y2K: {
    title: "✨ Y2K",
    description: "You are butterfly clips, chrome everything, and unapologetic maximalism. You don't do subtle. Your energy is a 2003 pop music video and honestly? We love it.",
    palette: ["#ff6ec7", "#a8ff78", "#78dbff", "#c77dff"],
    vibes: ["bold", "nostalgic", "loud", "shiny", "chaotic", "iconic"],
  },
  "Dark Academia": {
    title: "📚 Dark Academia",
    description: "You are candlelit libraries, marginalia, and the kind of person who has opinions about typefaces. You're always researching something no one asked about and lowkey thriving.",
    palette: ["#3d2b1f", "#8b7355", "#d4c5a9", "#1a1a2e"],
    vibes: ["intellectual", "moody", "obsessive", "literary", "mysterious", "deep"],
  },
  "Chaotic Creative": {
    title: "🌀 Chaotic Creative",
    description: "You are 14 open tabs, three unfinished projects, and one absolutely genius idea at 2am. You don't follow aesthetics — you accidentally create them. Controlled chaos is your love language.",
    palette: ["#ff9937", "#f67e7d", "#843b62", "#0b0032"],
    vibes: ["unhinged", "creative", "multitasker", "visionary", "restless", "electric"],
  },
};

const glowColors: Record<string, string> = {
  Cottagecore: "#8fc0a9",
  Y2K: "#ff6ec7",
  "Dark Academia": "#8b7355",
  "Chaotic Creative": "#ff9937",
};

function pickRandom10() {
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState(pickRandom10());
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (aesthetic: string) => setSelected(aesthetic);

  const handleNext = () => {
    if (!selected) return;
    setAnswers([...answers, selected]);
    setSelected(null);
    setCurrent(current + 1);
  };

  const getResult = () => {
    const count: Record<string, number> = {};
    answers.forEach((a) => { count[a] = (count[a] || 0) + 1; });
    return Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];
  };

  const handleRetake = () => {
    setQuestions(pickRandom10());
    setCurrent(0);
    setAnswers([]);
    setSelected(null);
    setStarted(false);
  };

  const bgStyle: React.CSSProperties = {
    background: `
      radial-gradient(ellipse at top left, #8fc0a980 0%, transparent 55%),
      radial-gradient(ellipse at top right, #ff6ec780 0%, transparent 55%),
      radial-gradient(ellipse at bottom left, #8b735580 0%, transparent 55%),
      radial-gradient(ellipse at bottom right, #ff993780 0%, transparent 55%),
      #0a0a0a
    `,
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    fontFamily: "var(--font-space)",
    position: "relative",
    overflow: "hidden",
  };

  // START SCREEN
  if (!started) {
    return (
      <main style={bgStyle}>
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes glitch {
            0%, 100% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(2px, -2px); }
            60% { transform: translate(-1px, 1px); }
            80% { transform: translate(1px, -1px); }
          }
        `}</style>
        <div style={{ maxWidth: "640px", width: "100%", textAlign: "center", animation: "fadeIn 0.8s ease forwards" }}>
          <div style={{ fontSize: "2rem", marginBottom: "1.5rem", display: "flex", justifyContent: "center", gap: "1.5rem" }}>
            {["🌸", "✨", "🍂", "🎨"].map((emoji, i) => (
              <span key={emoji} style={{ animation: `float ${2 + i * 0.3}s ease-in-out infinite`, display: "inline-block" }}>{emoji}</span>
            ))}
          </div>
          <h1 style={{
            fontSize: "clamp(3rem, 8vw, 5.5rem)",
            fontWeight: 900,
            lineHeight: 1,
            marginBottom: "1rem",
            fontFamily: "var(--font-playfair)",
            background: "linear-gradient(135deg, #8fc0a9, #ff6ec7, #8b7355, #ff9937)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "glitch 4s infinite",
          }}>
            Aesthetic<br />DNA
          </h1>
          <p style={{ color: "#888", fontSize: "0.85rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
            a very serious scientific quiz
          </p>
          <div style={{ backgroundColor: "#1a1a1acc", backdropFilter: "blur(12px)", border: "1px solid #ffffff15", borderRadius: "16px", padding: "1.75rem", marginBottom: "2rem" }}>
            <p style={{ color: "#ccc", fontSize: "1.05rem", lineHeight: 1.8, margin: 0 }}>
              ⚠️ <span style={{ color: "#ff9937", fontWeight: 700 }}>warning:</span> May cause an identity crisis, 3 new pinterest boards, and the sudden urge to rearrange your entire room.
            </p>
            <hr style={{ border: "none", borderTop: "1px solid #ffffff10", margin: "1rem 0" }} />
            <p style={{ color: "#666", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>
              10 questions. No wrong answers. One very dramatic result card.<br />
              <span style={{ color: "#f67e7d" }}>Your aesthetic has been waiting to be named.</span>
            </p>
          </div>
          <button
            onClick={() => setStarted(true)}
            style={{ backgroundColor: "#ff9937", color: "#0a0a0a", border: "none", borderRadius: "999px", padding: "1rem 2.5rem", fontWeight: 800, fontSize: "1rem", cursor: "pointer", letterSpacing: "0.05em", boxShadow: "0 0 24px #ff993760", transition: "all 0.3s ease" }}
          >
            find out who you are  →
          </button>
          <p style={{ color: "#eee0e0", fontSize: "0.75rem", marginTop: "1rem" }}>results may or may not change your entire personality</p>
        </div>
      </main>
    );
  }

  // RESULT SCREEN
  if (current === questions.length) {
    const result = results[getResult()];
    return (
      <main style={bgStyle}>
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
        <div style={{ maxWidth: "600px", width: "100%", textAlign: "center", animation: "fadeIn 0.6s ease forwards" }}>
          <p style={{ color: "#888", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>Your Aesthetic DNA is…</p>
          <div style={{ backgroundColor: "#1a1a1acc", backdropFilter: "blur(12px)", border: "1px solid #333", borderRadius: "16px", padding: "2.5rem", marginBottom: "1.5rem" }}>
            <h1 style={{ color: "#ffffff", fontSize: "2rem", fontWeight: 800, marginBottom: "1rem", fontFamily: "var(--font-playfair)" }}>{result.title}</h1>
            <p style={{ color: "#aaa", lineHeight: 1.8, fontSize: "1rem", marginBottom: "2rem" }}>{result.description}</p>
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "#666", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Your Palette</p>
              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
                {result.palette.map((color) => (
                  <div key={color} style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: color, boxShadow: `0 0 12px ${color}60` }} />
                ))}
              </div>
            </div>
            <div>
              <p style={{ color: "#666", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Your Vibes</p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
                {result.vibes.map((vibe) => (
                  <span key={vibe} style={{ backgroundColor: "#ffffff10", color: "#ccc", fontSize: "0.8rem", padding: "0.3rem 0.9rem", borderRadius: "999px", border: "1px solid #333" }}>{vibe}</span>
                ))}
              </div>
            </div>
          </div>
          <button onClick={handleRetake} style={{ backgroundColor: "#ff9937", color: "#0f0f0f", border: "none", borderRadius: "999px", padding: "0.75rem 2rem", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer" }}>
            Retake Quiz ↺
          </button>
        </div>
      </main>
    );
  }

  // QUIZ SCREEN
  return (
    <main style={bgStyle}>
      <div style={{ maxWidth: "600px", width: "100%" }}>
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <span style={{ color: "#888", fontSize: "0.85rem" }}>Question {current + 1} of {questions.length}</span>
            <span style={{ color: "#888", fontSize: "0.85rem" }}>{Math.round((current / questions.length) * 100)}%</span>
          </div>
          <div style={{ backgroundColor: "#ffffff20", borderRadius: "999px", height: "4px" }}>
            <div style={{ backgroundColor: "#ff9937", height: "4px", borderRadius: "999px", width: `${(current / questions.length) * 100}%`, transition: "width 0.3s ease" }} />
          </div>
        </div>

        <h2 style={{ color: "#ffffff", fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.4, fontFamily: "var(--font-playfair)" }}>
          {questions[current].question}
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
          {questions[current].options.map((option) => {
            const glow = glowColors[option.aesthetic];
            const isSelected = selected === option.aesthetic;
            return (
              <button
                key={option.text}
                onClick={() => handleSelect(option.aesthetic)}
                style={{
                  backgroundColor: isSelected ? `${glow}20` : "#1a1a1acc",
                  backdropFilter: "blur(8px)",
                  border: isSelected ? `1px solid ${glow}` : "1px solid #ffffff20",
                  borderRadius: "10px",
                  padding: "1rem 1.25rem",
                  color: isSelected ? glow : "#ccc",
                  fontSize: "0.95rem",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: isSelected ? `0 0 16px ${glow}60, 0 0 32px ${glow}30` : "none",
                  width: "100%",
                }}
              >
                {option.text}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleNext}
          disabled={!selected}
          style={{
            backgroundColor: selected ? "#ff9937" : "#333",
            color: selected ? "#0f0f0f" : "#666",
            border: "none",
            borderRadius: "999px",
            padding: "0.75rem 2rem",
            fontWeight: 700,
            fontSize: "0.95rem",
            cursor: selected ? "pointer" : "not-allowed",
            transition: "all 0.2s ease",
          }}
        >
          Next →
        </button>
      </div>
    </main>
  );
}