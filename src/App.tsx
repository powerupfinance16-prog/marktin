import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [view, setView] = useState<'home' | 'form'>('home');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const fullText = "Great things come to those who wait.";
  const splitIndex = "Great things come to ".length;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
      </video>

      {/* Navigation Bar */}
      <nav className="relative z-10 flex flex-row items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div 
          className="text-3xl tracking-tight text-foreground font-serif cursor-pointer"
          onClick={() => setView('home')}
        >
          RankWise<sup className="text-xs">®</sup>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => setView('home')} className="text-sm text-foreground transition-colors">Home</button>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Studio</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Journal</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Reach Us</a>
        </div>

        <button 
          onClick={() => setView('form')} 
          className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03] inline-block"
        >
          Begin Access
        </button>
      </nav>

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.main 
            key="home"
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 min-h-[calc(100vh-88px)]"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl mx-auto font-normal font-serif animate-fade-rise">
              Where focus rises <br className="block sm:hidden" />
              <em className="not-italic text-muted-foreground">through the noise.</em>
            </h1>
            
            <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto mt-6 leading-relaxed animate-fade-rise-delay px-2 sm:px-0">
              We're building tools to help students focus deeper through advanced systems and psychological tools.
            </p>
            
            <button 
              onClick={() => setView('form')} 
              className="liquid-glass rounded-full px-14 py-5 text-base text-foreground mt-12 transition-transform hover:scale-[1.03] cursor-pointer animate-fade-rise-delay-2 inline-block"
            >
              Begin Access
            </button>
          </motion.main>
        ) : (
          <motion.main 
            key="form"
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 min-h-[calc(100vh-88px)]"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-5xl mx-auto font-normal font-serif">
              <motion.span
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 1 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.05,
                    },
                  },
                }}
              >
                {fullText.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                    className={i >= splitIndex ? "text-muted-foreground" : ""}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed"
            >
              Join the exclusive waitlist to get early access to RankWise.
            </motion.p>
            
            <motion.form 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.5 }}
              className="mt-12 flex flex-col sm:flex-row gap-4 w-full max-w-md" 
              onSubmit={async (e) => {
                e.preventDefault();
                setIsSubmitting(true);
                setSubmitStatus('idle');

                const formData = new FormData(e.currentTarget);
                formData.append("access_key", "8c913757-4a9c-43b4-959c-45791fd4e36d");

                try {
                  const res = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                  });
                  
                  if (res.ok) {
                    setSubmitStatus('success');
                    setTimeout(() => {
                      setView('home');
                      setSubmitStatus('idle');
                    }, 3000);
                  } else {
                    setSubmitStatus('error');
                  }
                } catch (err) {
                  setSubmitStatus('error');
                }
                setIsSubmitting(false);
              }}
            >
              <input 
                type="email" 
                name="email"
                placeholder="Enter your email address" 
                required
                disabled={isSubmitting || submitStatus === 'success'}
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-white/30 transition-colors disabled:opacity-50"
              />
              <button 
                type="submit" 
                disabled={isSubmitting || submitStatus === 'success'}
                className="liquid-glass rounded-full px-8 py-4 text-base text-foreground transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? 'Joining...' : submitStatus === 'success' ? 'Joined!' : 'Join Waitlist'}
              </button>
            </motion.form>

            {submitStatus === 'success' && (
              <motion.p 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-emerald-400 text-sm mt-4"
              >
                Welcome to the waitlist. We'll be in touch soon.
              </motion.p>
            )}

            {submitStatus === 'error' && (
              <motion.p 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-4"
              >
                Something went wrong. Please try again.
              </motion.p>
            )}
            
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 0.5 }}
              onClick={() => setView('home')} 
              className="mt-12 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              &larr; Return to Home
            </motion.button>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
