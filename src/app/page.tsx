"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setTime(new Date());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 px-6">
      <h1 className="text-3xl font-semibold tracking-tight">website-test</h1>
      {time && (
        <time
          className="text-lg text-zinc-600 dark:text-zinc-400"
          dateTime={time.toISOString()}
        >
          {time.toLocaleString()}
        </time>
      )}
      <h2>really cool</h2>
      new branch!
    </main>
  );
}
