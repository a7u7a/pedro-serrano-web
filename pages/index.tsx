import type { GetStaticProps } from "next";
import Head from "next/head";
import MainScene from "../components/main-scene";
import { getProjects } from "../lib/posts";
import { PesePost } from "../lib/interfaces";

interface HomeProps {
  builtProj: PesePost[];
  experimentsProj: PesePost[];
}

const Home = ({ builtProj, experimentsProj }: HomeProps) => {
  return (
    <>
      <Head>
        <title>Pedro Serrano</title>
        <meta
          name="description"
          content="Pedro Serrano, Berlin-based spatial designer"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="h-screen w-screen">
        <MainScene builtProj={builtProj} experimentsProj={experimentsProj} />
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const { built, experiments } = await getProjects();
  return {
    props: {
      builtProj: built,
      experimentsProj: experiments,
    },
  };
};

export default Home;
