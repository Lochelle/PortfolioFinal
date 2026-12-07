const page = () => {
  return (
    <div className="py-32 px-64 flex flex-col">
      <div className="flex flex-col gap-y-8">
        <div className="grid grid-cols-2 gap-x-16">
          <div className="flex flex-col gap-y-16">
            <h1 className="text-9xl font-space-grotesk text-brand">About</h1>
            <div className="flex flex-col gap-y-4">
              <p>
                When I was younger, I was always fascinated by video games. I
                could spend hours playing them, getting lost in their worlds,
                enjoying the gameplay, and discovering new things. Back then, I
                never really thought much about how they were made. I was just a
                kid who genuinely loved playing games. But as I grew older, I
                started becoming curious about what happened behind the screen.
                I began wondering how the characters moved, how the game
                mechanics worked, and how people were able to turn their ideas
                into something you could actually play.
              </p>
              <p>
                That curiosity slowly grew into an interest in technology and
                eventually led me to programming. At some point, I realized that
                I didn't just want to enjoy what other people created. I also
                wanted to learn how to create things myself. I wanted to
                understand the process behind the things that fascinated me as a
                child.
              </p>
              <p>
                Looking back, I never expected that something as simple as
                playing video games would influence the path I would take in
                life. What started as a childhood hobby eventually became the
                reason I developed an interest in programming. In a way, games
                didn't just entertain me growing up; they helped me discover
                what I wanted to pursue.
              </p>
            </div>
            <div className="flex flex-col gap-y-8">
              <div className="">
                <p className="font-space-grotesk text-brand font-semibold text-4xl">
                  Experiences
                </p>
              </div>
              <ul className="">
                <li className="flex flex-row gap-x-2 items-center">
                  <span className="text-brand">•</span>
                  <span>2.5+ years of experience in python</span>
                </li>
                <li className="flex flex-row gap-x-2 items-center">
                  <span className="text-brand">•</span>
                  <span>2.5+ years of experience in python</span>
                </li>
                <li className="flex flex-row gap-x-2 items-center">
                  <span className="text-brand">•</span>
                  <span>2.5+ years of experience in python</span>
                </li>
              </ul>
            </div>
          </div>
          <div></div>
        </div>
      </div>
    </div>
  );
};

export default page;
