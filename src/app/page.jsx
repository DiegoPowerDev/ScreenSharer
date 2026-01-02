"use client";

import React, { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { IconPhone } from "@tabler/icons-react";

function App() {
  const Login = dynamic(() => import("@/components/login"), {
    suspense: true,
  });
  const Caller = dynamic(() => import("@/components/caller"), {
    suspense: true,
  });

  const [userName, setUserName] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [key, setKey] = useState(0);

  const reloadChild = () => {
    setKey((prevKey) => prevKey + 1);
  };

  return (
    <>
      {loaded ? (
        <Suspense fallback={<div></div>}>
          <Caller
            key={key}
            reloadFuction={reloadChild}
            userName={userName}
            setLoaded={setLoaded}
          />
        </Suspense>
      ) : (
        <>
          <header className="h-12 w-full flex items-center justify-center">
            <p className="flex h-full gap-2 text-4xl items-center text-white">
              Screen Sharer <IconPhone color="white" size={30} />
            </p>
          </header>
          <main className="w-full flex-1 flex flex-col">
            <Suspense fallback={<div></div>}>
              <Login setLoaded={setLoaded} setUserName={setUserName} />
            </Suspense>
          </main>
          <footer className="h-12 w-full font-bold flex items-center px-20 py-10 gap-2 justify-end   ">
            <p className="text-white">Created by: </p>
            <a
              className="text-red-500 hover:scale-110 transition duration-300"
              target="_blank"
              rel="noopener noreferrer"
              href="https://diegotorres-portfoliodev.vercel.app"
            >
              Diego Torres
            </a>
          </footer>
        </>
      )}
    </>
  );
}

export default App;
